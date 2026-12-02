"use client";

import { useState } from "react";
import SiteNav from "@/components/SiteNav";

const reviews = [
  ["Mariam A.", "Cloud Cleanser", "★★★★★", "The texture is so gentle and it makes my skin feel clean without feeling tight."],
  ["Salma H.", "Dew Drop Serum", "★★★★★", "I love how lightweight it feels. It fits easily into my morning routine."],
  ["Nour M.", "Soft Shield SPF", "★★★★☆", "Comfortable for everyday use and sits nicely under makeup."],
  ["Farah K.", "Calm Cloud Moisturizer", "★★★★★", "A lovely simple moisturizer. My skin feels soft after using it."]
];

export default function Reviews() {
  const [submitted, setSubmitted] = useState(false);

  function handleReviewSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <>
      <SiteNav />
      <main className="container">
        <header className="page-title">
          <div className="eyebrow">Kind words from our community</div>
          <h1>Customer Reviews</h1>
          <p className="muted">Honest feedback and little skincare wins from the SkinSync community.</p>
        </header>

        <section className="grid" aria-label="Customer testimonials">
          {reviews.map((review) => (
            <article className="card" key={review[0]}>
              <div className="stars" aria-label={review[2].length + " out of 5 stars"}>{review[2]}</div>
              <h3>{review[0]}</h3>
              <p className="muted">{review[1]}</p>
              <p className="review">“{review[3]}”</p>
            </article>
          ))}
        </section>

        <section className="form-card">
          <div className="eyebrow">Your voice matters</div>
          <h2>Share your experience</h2>
          <p className="muted">Tell us about a product or your SkinSync skincare journey.</p>
          <form onSubmit={handleReviewSubmit}>
            <div className="field">
              <label htmlFor="review-name">Your name</label>
              <input id="review-name" name="name" placeholder="Name" required />
            </div>
            <div className="field">
              <label htmlFor="review-product">Product</label>
              <input id="review-product" name="product" placeholder="What did you try?" required />
            </div>
            <div className="field">
              <label htmlFor="review-text">Your review</label>
              <textarea id="review-text" name="review" placeholder="Tell us what you think..." required />
            </div>
            <button type="submit">Submit review</button>
            {submitted && <p className="notice" role="status">Thank you for sharing your experience! This demo form does not publish reviews to the website yet.</p>}
          </form>
        </section>
      </main>
    </>
  );
}
