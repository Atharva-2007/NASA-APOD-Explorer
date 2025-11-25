import { useEffect, useState } from "react";
import { getRecentApod } from "../api/apodApi";
import {
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  Button,
  Input,
  Label,
  FormGroup,
  Spinner,
  Alert,
  Modal,
  ModalHeader,
  ModalBody,
} from "reactstrap";

function GalleryCard({ item, onClick }) {
  const isImage = item.media_type === "image";
  return (
    <Card
      className="bg-secondary border-0 h-100 shadow-sm"
      style={{ cursor: "pointer" }}
      onClick={onClick}
    >
      <div className="ratio ratio-4x3">
        {isImage ? (
          <img
            src={item.url}
            alt={item.title}
            className="w-100 h-100"
            style={{ objectFit: "cover" }}
          />
        ) : (
          <div className="d-flex align-items-center justify-content-center">
            Video
          </div>
        )}
      </div>
      <CardBody>
        <CardTitle tag="h5" className="mb-1">
          {item.title}
        </CardTitle>
        <p className="text-light-50 small mb-0">{item.date}</p>
      </CardBody>
    </Card>
  );
}

export default function ApodGallery() {
  const [items, setItems] = useState([]);
  const [days, setDays] = useState(9);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const data = await getRecentApod(days);
        setItems(data);
        setError("");
      } catch (err) {
        setError(err.message || "Failed to load gallery");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [days]);

  const handleDaysChange = (e) => {
    const value = parseInt(e.target.value || "1", 10);
    if (Number.isNaN(value)) return;
    setDays(Math.min(Math.max(value, 3), 30)); // clamp 3–30
  };

  return (
    <>
      <Row className="align-items-end mb-3">
        <Col xs="12" md="6" lg="4">
          <FormGroup className="mb-0">
            <Label for="recentDays">Recent days</Label>
            <Input
              id="recentDays"
              type="number"
              min="3"
              max="30"
              value={days}
              onChange={handleDaysChange}
              className="bg-dark text-light"
            />
            <small className="text-light-50">
              Shows last {days} days (max 30)
            </small>
          </FormGroup>
        </Col>
        <Col className="mt-3 mt-md-0 d-flex justify-content-md-end">
          {loading && (
            <div className="d-flex align-items-center">
              <Spinner size="sm" />
              <span className="ms-2">Loading gallery...</span>
            </div>
          )}
        </Col>
      </Row>

      {error && (
        <Alert color="danger" className="mb-3">
          {error}
        </Alert>
      )}

      <Row className="g-3">
        {items.map((item) => (
          <Col key={item.date} xs="12" sm="6" md="4" lg="3">
            <GalleryCard item={item} onClick={() => setSelected(item)} />
          </Col>
        ))}
        {!loading && !error && items.length === 0 && (
          <Col>
            <p className="text-center text-light-50">
              No APOD items available.
            </p>
          </Col>
        )}
      </Row>

      {/* Detail modal */}
      <Modal
        isOpen={!!selected}
        toggle={() => setSelected(null)}
        size="lg"
        centered
      >
        <ModalHeader toggle={() => setSelected(null)}>
          {selected?.title}
        </ModalHeader>
        <ModalBody className="bg-dark text-light">
          {selected && (
            <>
              <p className="text-light-50 small mb-2">{selected.date}</p>
              <div className="mb-3">
                {selected.media_type === "image" ? (
                  <img
                    src={selected.url}
                    alt={selected.title}
                    className="img-fluid rounded"
                  />
                ) : (
                  <div className="ratio ratio-16x9">
                    <iframe
                      src={selected.url}
                      title={selected.title}
                      allowFullScreen
                    />
                  </div>
                )}
              </div>
              <p style={{ whiteSpace: "pre-wrap" }}>{selected.explanation}</p>
              {selected.copyright && (
                <p className="text-end text-light-50 small mb-0">
                  © {selected.copyright}
                </p>
              )}
              <div className="mt-3 d-flex justify-content-end">
                <Button color="secondary" onClick={() => setSelected(null)}>
                  Close
                </Button>
              </div>
            </>
          )}
        </ModalBody>
      </Modal>
    </>
  );
}
