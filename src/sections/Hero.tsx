import cardOne from '../assets/images/mws740-sigiriya-617848_1920.jpg'
import cardTwo from '../assets/images/pexels-samirusandeepa-32547969.jpg'
import cardThree from '../assets/images/pexels-stephanie-perera-2153460865-34128250.jpg'
import cardFour from '../assets/images/pexels-ven-vijaya-1243576398-23229191.jpg'
import cardFive from '../assets/images/poswiecie-sigiriya-459197_1920.jpg'
import '../styles/hero.css'

export default function Hero() {
    return (
        <div className="hero">
            <h1>Sigiriya</h1>
            <p>The official web site of Sigiriya</p>

            <img src={cardOne} alt="" className="card one" />
            <img src={cardTwo} alt="" className="card two" />
            <img src={cardThree} alt="" className="card three" />
            <img src={cardFour} alt="" className="card four" />
            <img src={cardFive} alt="" className="card five" />
        </div>
    )
}
