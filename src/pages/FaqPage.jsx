// FaqPage.jsx

import React, { useState } from "react";
import { Search, FileQuestion, ShoppingBag, MessageCircle, Play, Mail, Sparkles, ChevronDown } from "lucide-react";
import { Panel, PageStack } from "../ui.jsx";
import { faqQuestions } from "../data.js";

export default function FaqPage({ setPage }) {
  const [open, setOpen] = useState(0);
  const [category, setCategory] = useState("Orders");
  const categories = ["Orders", "Payments", "Measurements", "Calendar", "Customers", "WhatsApp", "Store Setup", "General"];

  return (
    <PageStack>
      <div className="faq-hero">
        <div>
          <h2>How can we help you?</h2>
          <p>Find answers to common questions about using TailorPro.</p>
          <label className="search wide-search">
            <Search size={18} />
            <input placeholder="Search for help..." />
          </label>
        </div>
        <Sparkles size={60} />
      </div>

      <div className="faq-grid">
        <Panel title="Categories" icon={FileQuestion}>
          <div className="category-list">
            {categories.map((item) => (
              <button key={item} className={item === category ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
        </Panel>

        <Panel title={category} icon={ShoppingBag} className="span-2">
          {faqQuestions.map((question, index) => (
            <article className="faq-item" key={question}>
              <button onClick={() => setOpen(open === index ? -1 : index)}>
                {question}
                <ChevronDown size={16} />
              </button>
              {open === index && (
                <p>Go to Orders, add customer details, select item, add measurements, set delivery date and save. Your order will be created successfully.</p>
              )}
            </article>
          ))}
        </Panel>

        <div className="side-column">
          <Panel title="Chat on WhatsApp" icon={MessageCircle}>
            <p className="panel-note">Get instant help from our support team.</p>
            <button className="primary-button fill" onClick={() => setPage("enquiries")}>Chat Now</button>
          </Panel>
          <Panel title="Watch Tutorials" icon={Play}>
            <p className="panel-note">Step-by-step videos to help you use TailorPro.</p>
            <button className="secondary-button" onClick={() => setOpen(0)}><Play size={16} /> Watch Now</button>
          </Panel>
          <Panel title="Contact Support" icon={Mail}>
            <p className="panel-note">Can't find what you're looking for? We're here.</p>
            <button className="secondary-button" onClick={() => setPage("enquiries")}><Mail size={16} /> Contact Us</button>
          </Panel>
        </div>
      </div>
    </PageStack>
  );
}
