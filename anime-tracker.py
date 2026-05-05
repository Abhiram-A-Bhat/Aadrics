import json
import requests
try:
    with open('Onepiece.json','r')as f:
        saved = json.load(f)
except FileNotFoundError:
    saved = None
response = requests.get("https://api.jikan.moe/v4/anime/21/episodes", params={"page":12})
data = response.json()
latest = data['data'][-1]
if(saved is None or saved['mal_id']< latest['mal_id']):
    print("new Episode released")
    print(latest['title'])
    with open('Onepiece.json','w') as f:
        json.dump(data['data'][-1],f)
else:
    print('No new episodes released')