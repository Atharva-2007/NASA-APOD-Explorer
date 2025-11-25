import { useEffect, useState } from "react";
import { getApodByDate } from "../api/apodApi";
import {
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardText,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Spinner,
  Alert,
} from "reactstrap";

export default function DateApod() {
  const [date, setDate] = useState("");
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!date) return;

    try {
      setLoading(true);
      setError("");
      const data = await getApodByDate(date);
      setApod(data);
    } catch (err) {
      setError(err.message || "Failed to load APOD");
      setApod(null);
    } finally {
      setLoading(false);
    }
  };

  const isImage = apod?.media_type === "image";

  useEffect(() => {
    if (date) console.log("Date changed:", date);
  }, [date]);

  return (
    <>
      <Row className="justify-content-center mb-3">
        <Col lg="8">
          <Card className="bg-secondary border-0">
            <CardBody>
              <Form
                onSubmit={handleSubmit}
                className="d-flex flex-column flex-md-row align-items-md-end gap-3"
              >
                <FormGroup className="mb-0 flex-grow-1">
                  <Label for="apodDate" className="fw-semibold">
                    Pick a date
                  </Label>
                  <Input
                    id="apodDate"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="bg-dark text-light"
                  />
                </FormGroup>
                <Button
                  color="primary"
                  type="submit"
                  disabled={!date || loading}
                  className="mb-3"
                >
                  {loading ? (
                    <>
                      <Spinner size="sm" className="me-1" /> Loading...
                    </>
                  ) : (
                    "View APOD"
                  )}
                </Button>
              </Form>
            </CardBody>
          </Card>

          {error && (
            <Alert color="danger" className="mt-3">
              {error}
            </Alert>
          )}
        </Col>
      </Row>

      {apod && (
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
                      <iframe
                        src={apod.url}
                        title={apod.title}
                        allowFullScreen
                      />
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
      )}
    </>
  );
}
