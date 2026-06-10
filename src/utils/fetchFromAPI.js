import axios from 'axios';
export const BASE_URL='https://youtube-v31.p.rapidapi.com'
const options = {
  params: {
    maxResults: '50'
  },
	headers: {
		'x-rapidapi-key': '49859be8a4mshdeb8e289776a97ep1a51a4jsn2d49b8cf18b3',
		'x-rapidapi-host': 'youtube-v31.p.rapidapi.com'
	}
};
export const fetchFromAPI= async(url)=>{
    const {data}=await axios.get(`${BASE_URL}/${url}`,options);
    return data;
}