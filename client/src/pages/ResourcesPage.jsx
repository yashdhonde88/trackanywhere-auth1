import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { RESOURCE_DOCS } from "../data/resources";

function ResourceDocumentCard({ doc }) {
  return (
    <article className="ta-card" style={{ padding: 24, marginBottom: 24 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 16,
          marginBottom: 16
        }}
      >
        <div style={{ flex: "1 1 420px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
            <span className="ta-cat-badge">{doc.badge}</span>
            <span className="ta-use-tag" style={{ fontFamily: "monospace", fontSize: "0.75rem" }}>
              {doc.sourceFileName}
            </span>
          </div>
          <h2 className="ta-plan-title" style={{ marginBottom: 6 }}>
            {doc.title}
          </h2>
          <p className="ta-banner-desc">{doc.subtitle}</p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <a
            href={doc.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ta-btn-primary"
          >
            Open Original PDF
          </a>
          <a href={doc.pdfUrl} download={doc.sourceFileName} className="ta-btn-outline">
            Download PDF
          </a>
        </div>
      </div>

      <div
        className="ta-calc-result-card"
        style={{
          padding: 14,
          marginBottom: 20,
          borderRadius: 10
        }}
      >
        <p style={{ margin: 0, fontSize: "0.875rem", lineHeight: 1.55 }}>{doc.notice}</p>
      </div>

      <div className="ta-pricing-grid-2" style={{ marginBottom: 22 }}>
        {doc.highlights.map((item) => (
          <div key={item.label} className="ta-spec-card" style={{ padding: 16 }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, opacity: 0.75, marginBottom: 4 }}>
              {item.label}
            </div>
            <div style={{ fontSize: "0.95rem", fontWeight: 700, lineHeight: 1.4 }}>{item.value}</div>
          </div>
        ))}
      </div>

      {doc.tables.map((table) => (
        <div key={table.heading} className="ta-spec-card" style={{ marginBottom: 20 }}>
          <h3 className="ta-spec-heading">{table.heading}</h3>
          <div className="ta-table-scroll">
            <table className="ta-spec-table">
              <thead>
                <tr>
                  {table.columns.map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, idx) => (
                  <tr key={`${table.heading}-${idx}`}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={`${table.heading}-${idx}-${cIdx}`}
                        className={cIdx === 0 ? "ta-spec-key" : "ta-spec-val"}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {doc.lists.map((list) => (
        <div key={list.heading} className="ta-spec-card" style={{ marginBottom: 16 }}>
          <h3 className="ta-spec-heading">{list.heading}</h3>
          <ul className="ta-info-list" style={{ margin: 0 }}>
            {list.items.map((item) => (
              <li key={item}>
                <span className="ta-info-bullet">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </article>
  );
}

export default function ResourcesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDoc = searchParams.get("doc") || RESOURCE_DOCS[0].id;

  const [activeDocId, setActiveDocId] = useState(
    RESOURCE_DOCS.some((d) => d.id === initialDoc) ? initialDoc : RESOURCE_DOCS[0].id
  );

  useEffect(() => {
    const paramDoc = searchParams.get("doc");
    if (paramDoc && RESOURCE_DOCS.some((d) => d.id === paramDoc)) {
      setActiveDocId(paramDoc);
    }
  }, [searchParams]);

  const activeDoc =
    RESOURCE_DOCS.find((d) => d.id === activeDocId) || RESOURCE_DOCS[0];

  const handleSelectDoc = (docId) => {
    setActiveDocId(docId);
    setSearchParams({ doc: docId }, { replace: true });
  };

  return (
    <main className="ta-products-wrap">
      <div className="ta-products-container">
        <div style={{ marginBottom: 24 }}>
          <Link to="/" className="ta-back-link">
            <span>&larr;</span> Back to Track Anywhere Home
          </Link>
          <h1 className="ta-page-title">TrackAnywhere Resources &amp; Documentation</h1>
          <p className="ta-page-subtitle">
            Complete hardware installation manuals, Signimus Technologies GT06 SMS commands &amp;
            L57 binary communication protocol reference, Personal EV02 brochure, 51+ GPS bulk
            quotation (Rev. 4), and Khamele all-products catalog ({RESOURCE_DOCS.length} PDF
            documents).
          </p>
        </div>

        <div className="ta-detail-tabs" role="tablist" aria-label="Uploaded PDF Documents">
          {RESOURCE_DOCS.map((doc) => {
            const isSelected = activeDoc && activeDoc.id === doc.id;
            return (
              <button
                key={doc.id}
                type="button"
                role="tab"
                aria-selected={Boolean(isSelected)}
                onClick={() => handleSelectDoc(doc.id)}
                className={`ta-detail-tab-btn${isSelected ? " active" : ""}`}
                style={{ textAlign: "left" }}
              >
                <div>{doc.tabTitle || doc.title.split(" — ")[0]}</div>
                <div style={{ fontSize: "0.72rem", fontWeight: 500, opacity: 0.85, marginTop: 2 }}>
                  {doc.badge}
                </div>
              </button>
            );
          })}
        </div>

        {activeDoc && <ResourceDocumentCard doc={activeDoc} />}
      </div>
    </main>
  );
}
