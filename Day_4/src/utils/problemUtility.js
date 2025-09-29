const axios = require('axios');

const getLanguageById = (lang) => {

    const language = {
        "C++":54,
        "JavaScript":102,
        "Java":62,
        "Python":71
    }

    return language[lang.toLowerCase()];
}

const submitResult = async (submissions) => {

}

module.exports = {getLanguageById,submitResult};

// 

const options = {
  method: 'POST',
  url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
  params: {
    base64_encoded: 'true'
  },
  headers: {
    'x-rapidapi-key': 'dc343956a9mshab29dce4abbaedfp12ad78jsn3c74bb93064a',
    'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    submissions
  }
};

async function fetchData() {
	try {
		const response = await axios.request(options);
        return response.data;
    } catch (error) {
		console.error(error);
	}
}

return await fetchData();