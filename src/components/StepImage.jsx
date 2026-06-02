export default function StepImage({ src, alt, onClick }) {
  return (
    <div className="step-img-wrap" onClick={onClick} style={{ cursor: onClick ? 'zoom-in' : 'default' }}>
      <img src={src} alt={alt} className="step-img" />
    </div>
  )
}
