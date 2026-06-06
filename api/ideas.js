export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    const { page_number = 1, page_size = 10, sort = '-published_at' } = req.query;

    const url = new URL('https://suitmedia-backend.suitdev.com/api/ideas');
    url.searchParams.set('page[number]', page_number);
    url.searchParams.set('page[size]', page_size);
    url.searchParams.append('append[]', 'small_image');
    url.searchParams.append('append[]', 'medium_image');
    url.searchParams.set('sort', sort);

    try {
        const response = await fetch(url.toString(), {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            return res.status(response.status).json({ error: `API error: ${response.status}` });
        }

        const data = await response.json();
        return res.status(200).json(data);
    } catch (err) {
        return res.status(500).json({ error: 'Failed to fetch from Suitmedia API', detail: err.message });
    }
}