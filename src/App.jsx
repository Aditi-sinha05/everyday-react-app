import './App.css'
import First from './First'
import Second from './Second'
import Third from './Third'
import heelsImage from "./assets/heels.jpg";

function App() {
      let uname1 = "Heels"
      let url1 = heelsImage
      let uname2 = "Hoodie"
      let url2 = "https://i.pinimg.com/736x/9b/df/b1/9bdfb1a744d6c04f1a082489d07eef0f.jpg"
      let uname3 = "Bag"
      let url3 = "https://img.freepik.com/free-photo/colorful-simple-canvas-tote-bag-photography_1409-4259.jpg"
      
  return (
    <div className="store-page">
      <header className="store-header">
        <a className="store-brand" href="#" aria-label="Everyday home">
          everyday<span>.</span>
        </a>
        <span className="store-note">A little something for every day</span>
      </header>

      <main>
        <section className="store-intro" aria-labelledby="store-title">
          <p className="store-eyebrow">THE EVERYDAY EDIT</p>
          <h1 id="store-title">Find your new favourite.</h1>
          <p>Thoughtful picks, made to bring a little joy to your day.</p>
        </section>

        <section className="product-grid" aria-label="Featured products">
          <Second username={uname1} userimgurl={url1} />
          <Second username={uname2} userimgurl={url2} />
          <Second username={uname3} userimgurl={url3} />
        </section>
      </main>
    </div>
  )
}

export default App
