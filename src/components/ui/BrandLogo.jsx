import logo from '../../assets/logo.webp'

function BrandLogo({ className = '', textClassName = '', subtextClassName = '', imageClassName = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src={logo}
        alt="Manuta logo"
        className={`h-11 w-11 rounded-2xl object-cover ${imageClassName}`}
      />
      <div>
        <div className={`text-lg font-extrabold tracking-wide ${textClassName}`}>Manuta</div>
        <div className={`text-xs ${subtextClassName}`}>Business software</div>
      </div>
    </div>
  )
}

export default BrandLogo
