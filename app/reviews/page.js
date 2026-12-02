"use client";

import Link from "next/link";

const reviews = [
  ["Mariam A.", "Cloud Cleanser", "★★★★★", "The texture is so gentle and it makes my skin feel clean without feeling tight."],
  ["Salma H.", "Dew Drop Serum", "★★★★★", "I love how lightweight it feels. It fits easily into my morning routine."],
  ["Nour M.", "Soft Shield SPF", "★★★★☆", "Comfortable for everyday use and sits nicely under makeup."],
  ["Farah K.", "Calm Cloud Moisturizer", "★★★★★", "A lovely simple moisturizer. My skin feels soft after using it."]
];

export default function Reviews() {
  function handleReviewSubmit() {
    window.alert("Thanks! Review submission is a demo in this version.");
  }

  return (
    <>
      <nav className="nav">
        <Link className="logo" href="/">Skin<span>Sync</span></Link>
        <div className="links">
          <Link href="/products">Shop</Link>
          <Link href="/quiz">Skin Quiz</Link>
          <Link href="/">Home</Link>
        </div>
      </nav>

      <main className="container">
        <header className="page-title">
          <div className="eyebrow">Kind words from our community</div>
          <h1>Real routines, happy reviews</h1>
          <p className="muted">A little feedback from people exploring their skincare journey.</p>
        </header>

        <div className="grid">
          {reviews.map((review) => (
            <article className="card" key={review[0]}>
              <div className="stars">{review[2]}</div>
              <h3>{review[0]}</h3>
              <p className="muted">{review[1]}</p>
              <p className="review">“{review[3]}”</p>
            </article>
          ))}
        </div>

        <div className="form-card">
          <h2>Share your experience</h2>
          <p className="muted">This is a front-end demo form. Reviews are not saved to a database yet.</p>
          <form onSubmit={(event) => { event.preventDefault(); handleReviewSubmit(); }}>
            <div className="field">
              <label htmlFor="review-name">Your name</label>
              <input id="review-name" name="name" placeholder="Name" />
            </div>
            <div className="field">
              <label htmlFor="review-product">Product or brand</label>
              <input id="review-product" name="product" placeholder="What did you try?" />
            </div>
            <div className="field">
              <label htmlFor="review-text">Your review</label>
              <textarea id="review-text" name="review" placeholder="Tell us what you think..." />
            </div>
            <button type="submit">Submit review</button>
          </form>
        </div>
      </main>
    </>
  );
}
