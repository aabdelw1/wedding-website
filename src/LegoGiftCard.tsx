import React, { useEffect, useState } from "react";
import type { WeddingRegistryProps } from './WeddingRegistry';

const LOCAL_KEY = "registry_black_pearl_purchased";

export function LegoGiftCard({
  legoUrl = "https://www.lego.com/en-us/product/captain-jack-sparrows-pirate-ship-10365",
  productImageUrl = "/black_pearl.png",
  legoPrice = 379.99,
}: WeddingRegistryProps) {
  const [purchased, setPurchased] = useState<boolean>(false);

  useEffect(() => {
    setPurchased(localStorage.getItem(LOCAL_KEY) === "true");
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, String(purchased));
  }, [purchased]);

  return (
    <article className="card" id="lego">
      <h2>LEGO® The Black Pearl (Captain Jack Sparrow’s Pirate Ship)</h2>
      <div
        className="product"
        aria-label="Black Pearl product"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "18px",
          alignItems: "center",
        }}
      >
        <div className="thumb" aria-hidden="true" style={{
          width: "100%",
          aspectRatio: "1.2",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderRadius: "12px",
          background: "#fff6fa"
        }}>
          {productImageUrl ? (
            <img
              src={productImageUrl}
              alt="LEGO The Black Pearl set"
              style={{
                width: "100%",
                height: "auto",
                maxHeight: "100%",
                objectFit: "contain",
                display: "block",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
                background: "#fff6fa"
              }}
            />
          ) : (
            <span>Image</span>
          )}
        </div>
        <div>
          <div>
            <div className="price" aria-label="Price" style={{ fontSize: "1.5em", fontWeight: 600 }}>
              ${legoPrice.toFixed(2)}
            </div>
            <div style={{ fontSize: "0.95em", marginTop: "2px", color: "#555" }}>
              <span className="pill">Goal: <strong>1 of 1</strong></span>
            </div>
          </div>
          <div className="progress" aria-label="Purchase progress" style={{ margin: "10px 0" }}>
            <div className="bar" style={{ width: purchased ? "100%" : "0%" }} />
          </div>
          <div className="row">
            <a className="btn" href={legoUrl} target="_blank" rel="noopener">Buy from LEGO.com</a>
            <button
              className="btn outline"
              aria-pressed={purchased}
              onClick={() => setPurchased((p) => !p)}
            >
              {purchased ? "Marked as Purchased ✔" : "Mark as Purchased (local)"}
            </button>
          </div>
        </div>
      </div>
      <div className="sub" style={{fontSize:13}}>
        “Mark as Purchased” only saves on your device (demo). We’ll update the real status ourselves.
      </div>
    </article>
  );
}