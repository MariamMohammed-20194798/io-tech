const BASE = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const TOKEN = process.env.STRAPI_API_TOKEN || '';

type SearchParamValue = string | number | boolean | null | undefined;
type SearchParams = {
  [key: string]: SearchParamValue | SearchParams;
};

export async function strapiGet(path: string, searchParams?: SearchParams) {
  const url = new URL(`${BASE}/api/${path}`);
  if (searchParams) {
    Object.entries(searchParams).forEach(([k, v]) => {
      if (v != null) {
        if (typeof v === 'object') {
          // handle nested e.g. populate[photo]=true
          const add = (prefix: string, obj: SearchParams) => {
            Object.entries(obj).forEach(([kk, vv]) => {
              const key = `${prefix}[${kk}]`;
              if (typeof vv === 'object' && vv != null) add(key, vv);
              else if (vv != null) url.searchParams.set(key, String(vv));
            });
          };
          add(k, v);
        } else {
          url.searchParams.set(k, String(v));
        }
      }
    });
  }
  const headers: Record<string, string> = {};
  if (TOKEN) {
    headers.Authorization = `Bearer ${TOKEN}`;
  }

  const res = await fetch(url, {
    headers,
    next: { revalidate: 60 }, // ISR
  });
  if (!res.ok) throw new Error(`Strapi ${path} ${res.status} - ${res.statusText}`);
  return res.json();
}
