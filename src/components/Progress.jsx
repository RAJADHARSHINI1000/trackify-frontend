export default function Progress({ value }) {
  return <div className="progress-line"><span style={{ width: value + '%' }} /></div>;
}
