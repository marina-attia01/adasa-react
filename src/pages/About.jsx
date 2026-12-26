import data from "../data/posts.json";

function About() {
  const { siteInfo } = data;

  return (
    <div className="container section static-page">
      <h1>من نحن</h1>
      <p>
        {siteInfo.name} هي {siteInfo.description}
      </p>
      <h2>رسالتنا</h2>
      <p>
        نؤمن إن التصوير فن يقدر أي شخص يتعلمه. هدفنا نبسط المعلومة ونقدمها بشكل
        عملي، سواء كنت مبتدئ أو بتحترف التصوير.
      </p>
      <h2>تواصل معنا</h2>
      <p>تقدر تراسلنا على: {siteInfo.email}</p>
    </div>
  );
}

export default About;
