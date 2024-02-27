import axios from 'axios';

export async function callLoginApi(username: string, password: string) {
  try {
    console.log(process.env.REACT_APP_API_URL);

    const result = await axios.post(process.env.REACT_APP_API_URL + '/admin/login', {
      username,
      password,
    });
    return result.data;
  } catch (error) {}
}
