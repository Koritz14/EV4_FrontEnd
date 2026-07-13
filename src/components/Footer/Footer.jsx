function Footer() {
  const fechaActual = new Date().toLocaleDateString('es-CL')

  return (
    <footer className="footer">
      <p>Mauro - {fechaActual}</p>
    </footer>
  )
}

export default Footer
