import api from "services/api";
import New_api from "services/NewApi";

const sleep = (ms) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, ms);
  });

const timeDebounce = 800;
let searchOptionsArray = [];
let hasMore = false;
let currentSearch = "";
export async function loadOrganizations(search, loadedOptions, { page }) {
  await sleep(timeDebounce);
  if (!currentSearch) currentSearch = null;
  await api
    .post(`organizations/paginationOrganizations`, {
      page,
      perPage: 5,
      search,
    })
    .then((res) => {
      searchOptionsArray = [];
      hasMore = res.data.total > loadedOptions.length;
      if (res.data.data.length > 0) {
        res.data.data.forEach(({ name, id, timezone, currency }) => {
          searchOptionsArray.push({
            label: name,
            value: { id, currency, timezone },
          });
        });
      }
    });

  return {
    options: searchOptionsArray,
    additional: {
      page: page + 1,
    },
    hasMore,
  };
}

export const loadCategories = async () => {
  try {
    const response = await New_api.get("/categories", {
      params: { per_page: 100 },
    });
    return [undefined, response.data.data];
  } catch (error) {
    return [error, undefined];
  }
};

export const loadSubcategories = async (category_id) => {
  try {
    const response = await New_api.get(`/categories/${category_id}`);
    return [undefined, response.data.children];
  } catch (error) {
    return [error, undefined];
  }
};
