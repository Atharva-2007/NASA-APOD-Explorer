import { useEffect, useState } from "react";
import { getTodayApod } from "../api/apodApi";
import {
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardText,
  Spinner,
  Alert,
} from "reactstrap";

export default function TodayApod() {
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const data = await getTodayApod();
        setApod(data);
        setError("");
      } catch (err) {
        setError(err.message || "Failed to load APOD");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <Spinner />
        <span className="ms-2">Loading today&apos;s APOD...</span>
      </div>
    );
  }

  if (error) {
    return (
      <Alert color="danger" className="mt-3">
        {error}
      </Alert>
    );
  }

  if (!apod) return null;

  const isImage = apod.media_type === "image";

  return (
    <Row className="justify-content-center">
      <Col lg="10">
        <Card className="bg-secondary border-0 shadow">
          <CardBody>
            <CardTitle tag="h2" className="mb-1">
              {apod.title}
            </CardTitle>
            <p className="text-light-50 mb-3 small">{apod.date}</p>

            <div className="mb-3 rounded overflow-hidden">
              {isImage ? (
                <img
                  src={apod.url}
                  alt={apod.title}
                  className="img-fluid w-100"
                />
              ) : (
                <div className="ratio ratio-16x9">
                  <iframe src={apod.url} title={apod.title} allowFullScreen />
                </div>
              )}
            </div>

            <CardText style={{ whiteSpace: "pre-wrap" }}>
              {apod.explanation}
            </CardText>

            {apod.copyright && (
              <p className="text-end text-light-50 small mb-0">
                © {apod.copyright}
              </p>
            )}
          </CardBody>
        </Card>
      </Col>
    </Row>
  );
}
