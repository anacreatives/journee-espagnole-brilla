exports.handler = async function(event, context) {
  const TOKEN = 'nfp_3ocphF4UuJpyk2dzxiSanAKjVDEarY1J6879';
  const SITE_ID = 'b5c35656-85d7-4df1-9857-969b4802d135';
  
  try {
    const formsRes = await fetch(`https://api.netlify.com/api/v1/sites/${SITE_ID}/forms`, {
      headers: { 'Authorization': `Bearer ${TOKEN}` }
    });
    const forms = await formsRes.json();
    const form = forms.find(f => f.name === 'inscriptions-brilla');
    if (!form) return { statusCode: 404, body: JSON.stringify({ error: 'Formulaire non trouvé' }) };

    const subsRes = await fetch(`https://api.netlify.com/api/v1/forms/${form.id}/submissions?per_page=100`, {
      headers: { 'Authorization': `Bearer ${TOKEN}` }
    });
    const submissions = await subsRes.json();

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify(submissions)
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
