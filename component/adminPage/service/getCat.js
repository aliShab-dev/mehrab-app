const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const getCategories = async () => {
  try {
    const response = await fetch(`${BASE_URL}/api/subcategories/`, {
      method: "GET",
      // cache: "no-store", // ← This is the most important
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Server error: ${response.status} - ${errorText}`);
    }

    console.log("CATEGORY FETCH URL:", response.url);
    console.log("CATEGORY FETCH STATUS:", response.status);
    console.log(
      "CATEGORY FETCH COUNT:",
      Array.isArray(data) ? data.length : "not an array",
    );

    console.log(
      "CATEGORY FETCH ITEMS:",
      Array.isArray(data)
        ? data.map((item) => ({
            id: item.id,
            category_id: item.category_id,
            name: item.name,
          }))
        : data,
    );

    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Fetch error:", err);
    return [];
  }
};

export default getCategories;
