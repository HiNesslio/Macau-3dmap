"""Add the owner-approved models to the published snapshot, without cached DEM."""
from hashlib import sha256
from pathlib import Path
from urllib.request import urlopen
import json
import os

def without_private(row):
    return {key:value for key,value in row.items() if key not in
            ('terrainAsset','terrainBytes','sourceSHA256','uploaded')}

def main():
    settings=json.loads(Path('.github/macau-extension.json').read_bytes())
    path=Path('dist/city/manifest.json')
    original=path.read_bytes()
    if sha256(original).hexdigest()==settings.get('final'):
        return
    if sha256(original).hexdigest()!=settings['base']:
        raise ValueError('Existing manifest changed since review')
    if os.environ.get('LIVELOCAL'):
        live=Path(os.environ['LIVELOCAL'],'city/manifest.json').read_bytes()
    else:
        with urlopen('https://parkgo-senado-3d.chi-lio.chatgpt.site/city/manifest.json',timeout=35) as r:
            live=r.read(settings['size']+1)
    if sha256(live).hexdigest()!=settings['source']:
        raise ValueError('Live source manifest changed since review')
    public=json.loads(original); live=json.loads(live)
    landmarks=[without_private(x) for x in live['landmarks'] if x.get('asset') in
               ('science-refined','senado-facades')]
    furnishings=[without_private(x) for x in live['transport'] if x['group'] in
                 ('street','bus','season')]
    ids={x['id'] for x in landmarks+furnishings}
    night=[without_private(x) for x in live['night'] if x.get('parentId') in ids]
    assert len(landmarks)==2
    assert {x['id'] for x in public['night']}.isdisjoint(x['id'] for x in night)
    public['landmarks']+=landmarks;public['transport']+=furnishings;public['night']+=night
    public['roadside']=live['roadside']; public['stats']['streetFurniture']=live['stats']['streetFurniture']
    public['assetRevision']+='-landmarks-streets'
    for x in landmarks + furnishings + night:
        prefix='imports/'+x['asset'] if x.get('asset') else 'city/'+x['id']
        assert Path('dist',prefix+'.glb').is_file(),prefix
    assert Path('dist/city/roadside.json').is_file()
    result=json.dumps(public,ensure_ascii=False,separators=(',',':')).encode()
    if 'final' in settings:
        assert sha256(result).hexdigest()==settings['final']
    path.write_bytes(result)

if __name__=='__main__':
    main()
