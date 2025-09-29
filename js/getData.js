const BASE_URL = "https://jsonbek.uz/api/posts?style="

const category_url = "comedy"

const getData = async function () {
  try {
    const response = await fetch(BASE_URL + category_url)
    if (!response.ok) {
      throw new Error(`Xatolik bor ${response.status}`)
    }
    return await response.json()
  } catch (error) {
    return error.message
  }
}

export default getData
