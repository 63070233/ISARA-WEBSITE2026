// Netlify Function — Notion API Proxy
// แก้ปัญหา CORS โดยให้ Netlify เรียก Notion API แทน browser

const NOTION_TOKEN = process.env.NOTION_TOKEN;
const NOTION_VERSION = '2022-06-28';

exports.handler = async function(event) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json',
  };

  // Handle preflight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const params  = event.queryStringParameters || {};
    const action  = params.action;  // 'query' | 'blocks'
    const id      = params.id;

    let notionUrl, method, body;

    if (action === 'query') {
      // POST /v1/databases/{id}/query
      notionUrl = `https://api.notion.com/v1/databases/${id}/query`;
      method    = 'POST';
      body      = JSON.stringify({
        sorts: [{ property: 'วันที่', direction: 'descending' }],
        filter: { property: 'สถานะ', select: { equals: 'เผยแพร่' } }
      });
    } else if (action === 'blocks') {
      // GET /v1/blocks/{id}/children
      notionUrl = `https://api.notion.com/v1/blocks/${id}/children`;
      method    = 'GET';
      body      = undefined;
    } else {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'invalid action' }) };
    }

    const res = await fetch(notionUrl, {
      method,
      headers: {
        'Authorization': `Bearer ${NOTION_TOKEN}`,
        'Notion-Version': NOTION_VERSION,
        'Content-Type': 'application/json',
      },
      body,
    });

    const data = await res.json();
    return { statusCode: res.status, headers, body: JSON.stringify(data) };

  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
