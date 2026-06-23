import React from "react";
import CategoryPage from "./CategoryPage";

export default function MoneyBorrowed() {
  return (
    <CategoryPage
      category="Money Borrowed"
      color="#dc2626"
      icon="📥"
      valueLabel="Amount Borrowed (₹)"
    />
  );
}