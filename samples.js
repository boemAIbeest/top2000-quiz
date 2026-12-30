const SAMPLES = {
  "mr-brightside": {url:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b2/1a/e8/b21ae8eb-9d11-2aaf-cc48-0e8ca210c485/mzaf_18420207698003017244.plus.aac.p.m4a", start:9.5, duur:13.2},
  "wonderwall": {url:"https://audio-ssl.itunes.apple.com/itunes-assets/Music4/v4/ee/41/a5/ee41a591-a5a7-bff0-9843-e476d97651dd/mzaf_8344593235982422017.plus.aac.p.m4a", start:9.4, duur:14},
  "titanium": {url:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/27/c2/c7/27c2c78c-318e-cd6c-deb4-ebcdfec2de24/mzaf_6964948339914536280.plus.aac.p.m4a", start:18.8, duur:11.2},
  "wake-me-up": {url:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4a/28/b6/4a28b6aa-1ffd-3303-38c5-77f5a9a44643/mzaf_17279026483960407346.plus.aac.p.m4a", start:5.1, duur:12.9},
  "zoutelande": {url:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/df/b3/86/dfb3863e-f4eb-cb02-75a2-e11490c7f727/mzaf_7220316442996085216.plus.aac.p.m4a", start:11.3, duur:12.7},
  "brabant": {deezer:3479451, start:10.5, duur:10.1},
  "sterrenstof": {deezer:7442952, start:18.6, duur:11.3, uit:.8},
  "bloed-zweet-en-tranen": {url:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a8/a4/7d/a8a47d7f-2f0d-2bd6-49de-f3b075e2c435/mzaf_5593572848283315706.plus.aac.p.m4a", start:16.3, duur:10.2},
  "lose-yourself": {url:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a4/6f/7a/a46f7a94-ba26-f5a1-77bc-031f0023b761/mzaf_11812309832533609000.plus.aac.p.m4a", start:7.4, duur:11, uit:.6, knop:"Speel fragment"},
  "viva-la-vida": {deezer:13444256, start:21.4, duur:8.5}
};
// De hoezen komen net als de muziek live van Apple. Zonder internet speelt de quiz gewoon door zonder plaatje.
const HOEZEN = {
  "Mr. Brightside": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/07/1a/5a/071a5aee-6e42-060c-35b9-6a6e45b9ea59/06UMGIM10441.rgb.jpg/600x600bb.jpg",
  "Wonderwall": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/04/92/e0/0492e08b-cbcc-9969-9ad6-8f5a0888068c/5051961007107.jpg/600x600bb.jpg",
  "Titanium": "https://is1-ssl.mzstatic.com/image/thumb/Features125/v4/f0/a4/2c/f0a42c10-829c-8b84-7ac2-271f45d4687e/dj.zykhivrk.jpg/600x600bb.jpg",
  "Wake Me Up": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/18/5b/1e/185b1ef5-5d97-19d8-aebf-8e29e41874ef/13UAAIM59255.rgb.jpg/600x600bb.jpg",
  "Zoutelande": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c2/ae/f7/c2aef7bd-56fc-65a5-ace7-1bb8d549c1fe/886446798295.jpg/600x600bb.jpg",
  "Brabant": "https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/f7/ec/1e/f7ec1ee8-c0a4-5806-67bb-96820a818fd0/00724354213052.jpg/600x600bb.jpg",
  "Sterrenstof": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/9f/85/02/9f850274-c4af-7e5f-dcb3-821652c54e1b/00602527905136.rgb.jpg/600x600bb.jpg",
  "Lose Yourself": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/08/23/fc/0823fcd9-cb44-695b-32bf-b3bf51d9f800/00606949351229.rgb.jpg/600x600bb.jpg",
  "Viva la Vida": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/52/aa/85/52aa851f-15b7-6322-f91f-df84b15b7b19/190295978044.jpg/600x600bb.jpg",
  "Jolene": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/0b/f8/1e/0bf81e88-de6e-aba3-9fd4-e7407bfbcc31/886445438048.jpg/600x600bb.jpg",
  "Wish You Were Here": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/aa/e0/ab/aae0ab6a-d906-a189-81bf-70b56aa43f7a/886445635843.jpg/600x600bb.jpg",
  "Stairway to Heaven": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/47/31/8e/47318e93-c0fa-35d1-8b84-809691955124/603497926121.jpg/600x600bb.jpg",
  "Roller Coaster": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/fe/7c/ef/fe7cef40-344b-5508-a61e-866f0ad18ba7/8714374065443.jpg/600x600bb.jpg",
  "Avond": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/2e/78/10/2e7810ab-ac17-b33c-7937-680e4a9ebc63/00602537842414.rgb.jpg/600x600bb.jpg",
  "Black": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e0/e1/7c/e0e17cf0-62e5-6312-f3df-2462960cc8f1/884977724745.jpg/600x600bb.jpg",
  "Fix You": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0c/82/48/0c8248a8-4a5b-d30d-8056-f32d650d2fc9/190295978068.jpg/600x600bb.jpg",
  "Hotel California": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/88/16/2c/88162c3d-46db-8321-61f3-3a47404cfe76/075596050920.jpg/600x600bb.jpg",
  "Piano Man": "https://is1-ssl.mzstatic.com/image/thumb/Features125/v4/67/f9/8d/67f98d03-7896-153f-4965-a92458c06965/dj.aiuntmgo.jpg/600x600bb.jpg",
  "Bohemian Rhapsody": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/dd/86/92/dd86925d-484d-8ee7-3985-ef3264214269/602527644264.jpg/600x600bb.jpg",
  "Bloed, zweet en tranen": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/d9/0b/13/d90b13cd-43a9-9282-a40f-a3c1653a0f7b/00602547259806.rgb.jpg/600x600bb.jpg"
};
