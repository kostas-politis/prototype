/// <reference path="../shared/types.js" />
// @ts-check

import { api } from "../shared/api.js";
import { Navbar } from "../components/navbar.js";
import { loadMap } from "../shared/loadmap.js";

function HomePage() {
  const $page = $(/* html */ `
    <div
      id="root"
      class="background-image vh-100"
    >
      <main class="container-xxl h-100">
        <!-- WECLOME SECTION -->
        <div
          class="col-md-8 mx-auto text-center d-flex flex-column justify-content-center h-100"
        >
          <img src="public/image/uel-logo.svg" alt="UEL Logo" height="200" />

          <h1 class="pt-4">University of East London</h1>
          <h5>Pioneering Futures since 1898</h5>
          <p class="pt-2">
            Experience the future of education with our Careers Guarantee. It's
            our commitment to help every student build the skills, confidence
            and industry connections they need to succeed in the real world.
            Start in January or September.
          </p>
        </div>
        <!-- COURSES SECTION -->
        <div class="mx-auto col-xl-10">
          <h2 class="text-center">Explore our courses</h2>
          <div class="container my-5">
            <h5>Undergraduate</h5>

            <div class="row g-4">
              <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100">
                  <img
                    src="https://picsum.photos/200/150?random=1"
                    class="card-img-top"
                    alt="..."
                  />
                  <div class="card-body">
                    <h5 class="card-title">Computer Science BSc (Hons)</h5>
                    <p class="card-text">
                      Gain essential expertise in software engineering,
                      Artificial Intelligence, information security, data
                      analytics, computer systems, databases, and networks on
                      our computer science degree.
                    </p>
                  </div>
                </div>
              </div>

              <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100">
                  <img
                    src="https://picsum.photos/200/150?random=2"
                    class="card-img-top"
                    alt="..."
                  />
                  <div class="card-body">
                    <h5 class="card-title">
                      Computing for Business BSc (Hons)
                    </h5>
                    <p class="card-text">
                      BSc (Hons) Computing for Business applies emerging
                      technology in a business context. It covers core computing
                      skills and specialised modules in business intelligence
                      including database systems, project management, analysis,
                      and design.
                    </p>
                  </div>
                </div>
              </div>

              <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100">
                  <img
                    src="https://picsum.photos/200/150?random=3"
                    class="card-img-top"
                    alt="..."
                  />
                  <div class="card-body">
                    <h5 class="card-title">
                      Data Science and Artificial Intelligence BSc (Hons)
                    </h5>
                    <p class="card-text">
                      This course integrates two key areas of computing: data
                      science and artificial intelligence. It tackles the
                      growing demand for professionals in both fields.
                    </p>
                  </div>
                </div>
              </div>

              <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100">
                  <img
                    src="https://picsum.photos/200/150?random=4"
                    class="card-img-top"
                    alt="..."
                  />
                  <div class="card-body">
                    <h5 class="card-title">
                      Cyber Security and Networks BSc (Hons)
                    </h5>
                    <p class="card-text">
                      In the ever-changing landscape of cybersecurity,
                      organisations grapple with evolving threats. This makes it
                      essential for both businesses and government agencies to
                      safeguard their systems. This increases the demand for
                      qualified cybersecurity professionals for proactive
                      defence strategies.
                    </p>
                  </div>
                </div>
              </div>

              <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100">
                  <img
                    src="https://picsum.photos/200/150?random=5"
                    class="card-img-top"
                    alt="..."
                  />
                  <div class="card-body">
                    <h5 class="card-title">
                      Applied Computing (Top-Up) BSc (Hons)
                    </h5>
                    <p class="card-text">
                      If you currently hold an HND (Higher National Diploma) or
                      equivalent, the BSc (Hons) Applied Computing (Top-Up)
                      allows you to gain a full undergraduate degree within one
                      year of study.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="container my-5">
            <h5>Postgraduate</h5>

            <div class="row g-4">
              <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100">
                  <img
                    src="https://picsum.photos/200/150?random=6"
                    class="card-img-top"
                    alt="..."
                  />
                  <div class="card-body">
                    <h5 class="card-title">Data Science MSc</h5>
                    <p class="card-text">
                      The MSc in Data Science is aimed at providing
                      opportunities for those who wish to establish expertise
                      and employment in data-centric, largely quantitative areas
                      within a broad range of professional disciplines and areas
                      of employment. A cross-disciplinary approach is therefore
                      central to the delivery of the programme.
                    </p>
                  </div>
                </div>
              </div>

              <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100">
                  <img
                    src="https://picsum.photos/200/150?random=7"
                    class="card-img-top"
                    alt="..."
                  />
                  <div class="card-body">
                    <h5 class="card-title">
                      Information Security and Digital Forensics MSc
                    </h5>
                    <p class="card-text">
                      The threat of cyber security attacks is increasingly
                      apparent to individuals and organisations across the
                      globe. From hacking to phishing, scamming to grooming, and
                      botnets to cyber-terrorism, the variety and ingenuity of
                      exploits appear to expand constantly.
                    </p>
                  </div>
                </div>
              </div>

              <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100">
                  <img
                    src="https://picsum.photos/200/150?random=8"
                    class="card-img-top"
                    alt="..."
                  />
                  <div class="card-body">
                    <h5 class="card-title">Internet of Things MSc</h5>
                    <p class="card-text">
                      This course has been designed to give you advanced
                      theoretical and specialist practical knowledge of
                      progressive and emerging topics in the Internet of Things
                      to design and engineer the next generation of connected
                      devices and systems.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- LOCATION SECTION -->
        <div class="mx-auto col-xl-10 py-5">
          <h2 class="text-center">Explore our campus</h2>
          <div id="map" class="mt-5" style="height: 400px;"></div>
        </div>
      </main>
    </div>
  `);

  $page.prepend(Navbar());

  return $page;
}

$(async function () {
  const $page = HomePage();
  $("#root").replaceWith($page);

  // Check Authentication
  const auth = await api.auth.check();
  if (auth.success && auth.data) {
    // See styles.css authentication section
    $page.addClass(`auth auth-${auth.data.role}`);
  }

  // Load Map
  loadMap();
});
