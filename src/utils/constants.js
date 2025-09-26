const GOOGLE_API_KEY = "AIzaSyAgyoSschdllsk83A2imWyV8iBsEynWVFU";

export const YOUTUBE_VIDEO_API = 
  "https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=25&regionCode=IN&maxResults=50&key=" 
  + GOOGLE_API_KEY;
