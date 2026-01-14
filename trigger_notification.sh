curl -X POST --url 'https://api.onesignal.com/notifications' \
 --header 'content-type: application/json; charset=utf-8' \
 --header 'authorization: fill_this_out' \
 --data \
 '{
  "app_id": "fill_this_out",
  "target_channel": "push",
  "name": "Testing basic setup",
  "headings": {
  	"en": "Update BO Seakun"
  },
  "contents": {
    "en": "Ada 3 order yang harus kamu followup 🤯"
  },
  "included_segments": [
    "Test User"
  ],
  "chrome_web_image": "https://avatars.githubusercontent.com/u/11823027?s=200&v=4"
}'
