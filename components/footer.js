import { Col, Row } from "react-bootstrap";
import { useEffect, useState } from "react";
import config, { labels } from "@/lib/content";

export default function Footer() {
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    const raw = process.env.LAST_UPDATED;
    if (!raw) return;
    const date = new Date(raw);
    if (Number.isNaN(date.getTime())) return;
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- formats with the visitor's locale, which only exists in the browser
    setLastUpdated(date.toLocaleDateString(undefined, options));
  }, []);

  return (
    <footer>
      <div className="d-flex flex-column justify-content-center align-items-center mt-5">
        <Row className="h-100 w-75">
          <Col className="text-center primary d-flex flex-column h-100 pt-2 pb-2 gap-1 footer-col align-items-center">
            <span className="text-muted main-text-regular">{labels.footerHeading}</span>
            <div className="d-flex flex-wrap justify-content-center gap-3 mt-1">
              {config.footerLinks ? Object.keys(config.footerLinks).map((key, index) => {
                const href = config.footerLinks[key];
                const isExternal = href.startsWith('http');
                return (
                  <a
                    key={index}
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                  >
                    {key}
                  </a>
                );
              }) : null}
            </div>
          </Col>
        </Row>
        <Row className="w-100">
          <div className="w-100 d-flex flex-column align-items-center justify-content-center pb-3">
            <hr className="w-100" />
            <p className="main-text-regular text-center mb-1">
              {config.footerText || ""}
            </p>
            {lastUpdated && (
              <p className="text-muted small mb-0">
                Last updated on {lastUpdated}
              </p>
            )}
          </div>
        </Row>
      </div>
    </footer>
  );
}
