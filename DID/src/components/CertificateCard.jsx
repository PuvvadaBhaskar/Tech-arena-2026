function CertificateCard({ certificate, isSelected, onSelect }) {
  return (
    <article className={`certificate-card ${isSelected ? 'selected' : ''}`}>
      <div className="certificate-header">
        <h3>{certificate.name}</h3>
        <label className="select-label">
          <input
            type="radio"
            name="selected-credential"
            checked={isSelected}
            onChange={() => onSelect(certificate.id || certificate.credentialId || certificate.name)}
          />
          Select
        </label>
      </div>

      <p>
        <strong>Degree:</strong> {certificate.degree}
      </p>
      <p>
        <strong>Issuer:</strong> {certificate.issuer}
      </p>
      <p>
        <strong>Year:</strong> {certificate.year}
      </p>
    </article>
  )
}

export default CertificateCard
