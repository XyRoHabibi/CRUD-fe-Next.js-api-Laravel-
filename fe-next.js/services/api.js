const BASE_URL = 'https://localhost:3000/api';

export default apiService = {

    ambilSemuaTugas: async () => {
        const response = await fetch(`${BASE_URL}/tugas`);
        const data = await response.json();
        return data;
    }
}