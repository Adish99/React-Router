//OG header code 
 <header className="section-navbar">
        <section className="top_txt">
          <div className="head container">
            <div className="head_txt">
              <p>Get Thapa Membership, 30-day return or refund guarantee.</p>
            </div>
            <div className="sing_in_up">
              <NavLink to="# ">SIGN IN</NavLink>
              <NavLink to="# ">SIGN UP</NavLink>
            </div>
          </div>
        </section>

        <div className="container">
          <div className="navbar-brand">
            <NavLink href="index">
              <p>ThapaFlix</p>
            </NavLink>
          </div>

          <nav className="navbar">
            <ul>
              <li className="nav-item">
                <NavLink to="/" className="nav-link">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/about"> about </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/movies" className="nav-link"> movies</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contact" className="nav-link"> contact</NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      //OG footer code

      <footer className="section-footer">
      <div className="footer-container container">
        <div className="content_1">
          <img src="./images/logo.png" alt="logo" />
          <p>
            Welcome to Thapa EcomStore, your ultimate destination for
            cutting-edge gadgets!
          </p>
          <img src="https://i.postimg.cc/Nj9dgJ98/cards.png" alt="cards" />
        </div>
        <div className="content_2">
          <h4>SHOPPING</h4>
          <a href="#">Computer Store</a>
          <a href="#">Laptop Store</a>
          <a href="#">Accessories</a>
          <a href="#">Sales & Discount</a>
        </div>
        <div className="content_3">
          <h4>Experience</h4>
          <a href="./contact.html">Contact Us</a>
          <a href="" target="_blank">
            Payment Method
          </a>
          <a href="" target="_blank">
            Delivery
          </a>
          <a href="" target="_blank">
            Return and Exchange
          </a>
        </div>
        <div className="content_4">
          <h4>NEWSLETTER</h4>
          <p>
            Be the first to know about new
            <br />
            arrivals, sales & promos!
          </p>
          <div className="f-mail">
            <input type="email" placeholder="Your Email" />
            <i className="bx bx-envelope"></i>
          </div>
          <hr />
        </div>
      </div>
      <div className="f-design">
        <div className="f-design-txt">
          <p>Design and Code by Thapa Technical</p>
        </div>
      </div>
    </footer>

    // Titanic movies api with my own api key 
    movies sample api of titanic
https://www.omdbapi.com/?s=titanic&apikey=e2288fa8&page=1

//Li code with proper css access
 <li className="hero-container">
            <div className="main-container">
                <div className="poster-container">
                    <img src={currVal.Poster} alt={currVal.imdbID} className="poster" />
                </div>
                <div className="ticket-container">
            <div className="ticket_content">
    <button className="ticket_buy-btn">Watch Now</button>
            </div>
                </div>
            </div>
                        </li>

                        //Movies data css
                        .hero-container {
  width: 100%;
  margin: auto;
  display: flex;
  margin-top: 3.2rem;
}

.main-container {
  width: 270px;
  height: 540px;
  position: relative;
  margin: 0 20px;
}

.poster-container {
  width: 230px;
  position: absolute;
  top: 0;
  left: 20px;
  z-index: 9999;
}

.poster {
  width: 100%;
  height: 37rem;
  box-shadow: 0 5px 20px 3px rgba(0, 0, 0, 0.6);
}

.ticket-container {
  background: #fff;
  width: 270px;
  height: 42rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 5px;
  position: absolute;
  top: 20px;
  box-shadow: 0 5px 20px 3px rgba(0, 0, 0, 0.6);
  opacity: 1;
}

/* .main-container:hover .ticket-container {
    opacity: 1;
    animation: bounceIn 0.6s linear;
  } */

@keyframes bounceIn {
  0%,
  20%,
  40%,
  60%,
  80%,
  to {
    -webkit-animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    -webkit-transform: scale3d(0.3, 0.3, 0.3);
    transform: scale3d(0.3, 0.3, 0.3);
  }
  20% {
    -webkit-transform: scale3d(1.03, 1.03, 1.03);
    transform: scale3d(1.03, 1.03, 1.03);
  }
  40% {
    -webkit-transform: scale3d(0.9, 0.9, 0.9);
    transform: scale3d(0.9, 0.9, 0.9);
  }
  60% {
    opacity: 1;
    -webkit-transform: scale3d(1.01, 1.01, 1.01);
    transform: scale3d(1.01, 1.01, 1.01);
  }
  80% {
    -webkit-transform: scale3d(0.97, 0.97, 0.97);
    transform: scale3d(0.97, 0.97, 0.97);
  }
  to {
    opacity: 1;
    -webkit-transform: scaleX(1);
    transform: scaleX(1);
  }
}

.ticket__content {
  width: 100%;
  position: absolute;
  bottom: 0;
  text-align: center;
}

.ticket__movie-title {
  text-transform: uppercase;
  margin-bottom: 5px;
}

.ticket__movie-slogan {
  color: #999;
  font-size: 0.9rem;
  margin-bottom: 20px;
}

.ticket__current-price {
  color: #69c982;
  font-size: 1.4rem;
  font-weight: bold;
}

.ticket__old-price {
  color: #999;
  text-decoration: line-through;
  margin-bottom: 10px;
}

.ticket__buy-btn {
  cursor: pointer;
  width: 100%;
  background: #2f2f2f;
  color: white;
  padding: 15px 0;
  font-size: 1rem;
  font-weight: bold;
  text-transform: uppercase;
  border: 0;
  border-bottom-left-radius: 5px;
  border-bottom-right-radius: 5px;
}

// Why React is a Single Page Application (SPA)

Definition of SPA
A Single Page Application is a web app that loads only one HTML page and dynamically updates the content on that page as the user interacts, without refreshing the entire page.

How React Works as SPA

When you build a React app, you typically have a single index.html file.

React uses client-side rendering: JavaScript takes control of the DOM and changes views dynamically.

React Router (or similar libraries) handles navigation. Instead of making full HTTP requests for new pages, React intercepts the navigation event and loads the relevant component without reloading the page.

This makes transitions smooth and fast, mimicking a multi-page app while actually being a single-page structure.

Example
If you navigate from /home to /about in a React app:

The browser URL changes (thanks to history.pushState).

No new HTML page is fetched from the server.

React dynamically renders the About component in the same index.html.

🔄 Difference Between React and Plain JavaScript (JS) in This Context
Feature	React (SPA)	Plain JavaScript (Multi-page or Vanilla SPA)
Page Loading	Loads one index.html and updates content dynamically	Each navigation usually reloads a new HTML file (unless you manually code SPA behavior)
Routing	Managed by libraries like React Router (client-side)	Browser default routing (server-side), full refresh on each navigation
DOM Handling	Uses Virtual DOM to efficiently update only changed parts	Direct DOM manipulation (e.g., document.getElementById()) which can be slower and harder to maintain
Scalability	Easier for large apps: component-based, reusable UI	Becomes messy with many scripts and manual DOM updates
User Experience	Seamless, faster navigation with no reloads	Slower, flickers during full page reloads

       //Individual card layout 
       import { NavLink, useLoaderData } from "react-router-dom"

export const MoviesDetail=()=>{
 const moviesData=useLoaderData();
 console.log(moviesData);
    return(
        <>
       <li className="hero-container hero-movie-container">
        <div className="main-container">
        <div className="poster-container">
                <img src className="poster" alt/>
        </div>
        <div className="ticket-container">
        <div className="ticket__content">
            <h4 className="ticket__movie-title"></h4>
            <p className="ticket__current-price">Type:</p>
            <p className="ticket__current-price">Type:</p>
            <button className="ticket__buy-btn">Buy Now</button>
        </div>
        </div>
        </div>
       </li>
        </>
    )
}     

//CSS Modules of Individual card create my Me

.hero-container {
  width: 100%;
  margin: auto;
  display: flex;
  margin-top: 3.2rem;
}

.main-container {
  width: 270px;
  height: 540px;
  position: relative;
  margin: 0 20px;
}

.poster-container {
  width: 220px;
  position: absolute;
  top: 0;
  left: 20px;
  z-index: 9999;
}

.poster {
  width: 100%;
  height: 31rem;
  box-shadow: 0 5px 20px 3px rgba(0, 0, 0, 0.6);
}

.ticket-container {
  background: #fff;
  width:500px;
  height:50rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 5px;
  position: absolute;
  top: 20px;
  box-shadow: 0 5px 20px 3px rgba(0, 0, 0, 0.6);
  opacity: 1;
}

/* .main-container:hover .ticket-container {
    opacity: 1;
    animation: bounceIn 0.6s linear;
  } */

@keyframes bounceIn {
  0%,
  20%,
  40%,
  60%,
  80%,
  to {
    -webkit-animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    -webkit-transform: scale3d(0.3, 0.3, 0.3);
    transform: scale3d(0.3, 0.3, 0.3);
  }
  20% {
    -webkit-transform: scale3d(1.03, 1.03, 1.03);
    transform: scale3d(1.03, 1.03, 1.03);
  }
  40% {
    -webkit-transform: scale3d(0.9, 0.9, 0.9);
    transform: scale3d(0.9, 0.9, 0.9);
  }
  60% {
    opacity: 1;
    -webkit-transform: scale3d(1.01, 1.01, 1.01);
    transform: scale3d(1.01, 1.01, 1.01);
  }
  80% {
    -webkit-transform: scale3d(0.97, 0.97, 0.97);
    transform: scale3d(0.97, 0.97, 0.97);
  }
  to {
    opacity: 1;
    -webkit-transform: scaleX(1);
    transform: scaleX(1);
  }
}

.ticket__content {
  width: 100%;
  position: absolute;
  bottom: 0;
  text-align: center;
}

.ticket__movie-title {
  text-transform: uppercase;
  margin-bottom: 5px;
}

.ticket__movie-slogan {
  color: #999;
  font-size: 0.9rem;
  margin-bottom: 20px;
}

.ticket__current-price {
  color:red;
  font-size: 1.4rem;
  font-weight: bold;
}

.ticket__old-price {
  color: #999;
  text-decoration: line-through;
  margin-bottom: 10px;
}

.ticket__buy-btn {
  cursor: pointer;
  width: 100%;

  background: #2f2f2f;
  color: white;
  padding: 15px 0;
  font-size: 1rem;
  font-weight: bold;
  text-transform: uppercase;
  border: 0;
  border-bottom-left-radius: 5px;
  border-bottom-right-radius: 5px;
}

//Final ready layout of individual card 
  <li className={`${styles["hero-container"]} ${styles["hero-movie-container"]}`}>
        <div className={styles["main-container"]}>
        <div className={styles["poster-container"]}>
            <NavLink to="#">
                <img src={Poster} className={styles.poster} alt={imdbID}/>
            </NavLink>
        </div>
        <div className={styles["ticket-container"]}>
        <div className={styles.ticket__content}>
            <h4 className={styles["ticket__movie-title"]}>{Title}</h4>
            <p>{Plot}</p>
            <p className={styles["ticket__current-price"]}>Year:{Year}</p>
            <p className={styles["ticket__current-price"]}>Type:{imdbRating}</p>
        <button className={styles["ticket__buy-btn"]}>Buy Now</button>
        </div>
        </div>
        </div>
       </li>

       //contact us page layout 
         <section className="container ">
        <h2 className="section-common--heading">contact us</h2>
        <p className="section-common--subheading">
          Get in touch with us. We are always here to help you.
        </p>

        <div className="section-contact">
          <div className=" grid grid-two--cols">
            <div className="contact-content">
              <form>
                <div className="grid grid-two-cols mb-3">
                  <div>
                    <label htmlFor="username">full name</label>
                    <input
                      type="text"
                      name="username"
                      id="username"
                      required
                      autoComplete="off"
                      placeholder="enter full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email">email address</label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      autoComplete="off"
                      placeholder="abc@karki.com"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="message">message</label>
                  <textarea
                    name="message"
                    id="message "
                    cols="30"
                    rows="10"
                    placeholder="we are always here to help you."
                  ></textarea>
                </div>

                <div className="mt-3">
                  <button type="submit" className="btn contact-btn">
                    send message
                  </button>
                </div>
              </form>
            </div>
            <div className="contact-image">
              <figure>
                <img
                  src="/images/contact.png"
                  alt="contact pic"
                  className="contact_image"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>


      //Home page code template
        <main>
      <section className="section-hero">
        <div className="container grid grid-two--cols">
          <div className="section-hero--content">
            <p className="hero-subheading">
              Explore the Latest in Movie Industries
            </p>
            <h1 className="hero-heading">
              Unlimited Movie, TVs Shows, & More.
            </h1>
            <p className="hero-para">
              Discover the Top Best Movies and Dramas with a catchy subtitle
              like Your Ultimate Guide to Must-Watch Content.
            </p>
            <div className="hero-btn">
              <NavLink to="/movies" className="btn">
                Explore Now
              </NavLink>
            </div>
          </div>
          <div className="section-hero-image">
            <img
              // src="./assets/images/movies.png"
              src="images/movie.jpeg"
              alt="movies poster"
              width="150"
              height="120"
            />
          </div>
        </div>
        <div className="custom-shape-divider-bottom-1696038172">
          <svg
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
              opacity=".25"
              className="shape-fill"
            ></path>
            <path
              d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
              opacity=".5"
              className="shape-fill"
            ></path>
            <path
              d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
              className="shape-fill"
            ></path>
          </svg>
        </div>
      </section>
    </main>