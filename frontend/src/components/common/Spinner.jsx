const Spinner = ({ text = 'Loading...' }) => (
  <div className="d-flex justify-content-center align-items-center py-5">
    <div className="spinner-border text-primary me-2" role="status" />
    <span className="text-muted">{text}</span>
  </div>
);

export default Spinner;
