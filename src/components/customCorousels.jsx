import Carousel from 'react-bootstrap/Carousel';


function CustomCorousel() {
  return (
    <Carousel>
      <Carousel.Item>
        <img style={{width:'100%',height:'400px'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2raXQkJHb4OvUbuNC5eEBB3fmGndZaFF-Ox0hBtUdPcU5ay2VPJUXz9_myYv7RsK1nKT2wMNUzDbY3kdNLarm3R8&s&ec=121630540" text="First slide" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img style={{width:'100%',height:'400px'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2raXQkJHb4OvUbuNC5eEBB3fmGndZaFF-Ox0hBtUdPcU5ay2VPJUXz9_myYv7RsK1nKT2wMNUzDbY3kdNLarm3R8&s&ec=121630540" text="Second slide" />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img  style={{width:'100%',height:'400px'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2raXQkJHb4OvUbuNC5eEBB3fmGndZaFF-Ox0hBtUdPcU5ay2VPJUXz9_myYv7RsK1nKT2wMNUzDbY3kdNLarm3R8&s&ec=121630540" text="Third slide" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CustomCorousel;