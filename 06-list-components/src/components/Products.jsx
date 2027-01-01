import Card from "./Card";
import './product.css'

const Products = () => {

  const products = [
    {
      id: 1,
      img: "https://i.pinimg.com/736x/4e/7c/b4/4e7cb404a821296737cfc0159a77bd6d.jpg",
      brand: "Coca Cola",
      des: "Lorem ipsum dolor sit amet.",
      price: "0.5$",
    },
    {
      id: 2,
      img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTI_CVdpUnuLegr0JXr3KIdT-8C9k2kFcv9syeNd0XDzXDw7ESC5rOBNTi4yDC5daWDdJd5B5ChlYNgNL0",
      brand: "Pepsi",
      des: "Lorem ipsum dolor sit amet.",
      price: "0.5$"
    },
    {
      id: 3,
      img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTnAHiiIdgHN1ew-887uIgOoFk3lLNiJw7bRpV8hNVK82c9ChXbdQWZYlGQBTTT-rMcyJGorFsUXVsupYU",
      brand: "Sprite",
      des: "Lorem ipsum dolor sit amet.",
      price: "0.5$"
    },
    {
      id: 4,
      img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQjgqnqNjhi4Dr8AbfnTy-pVwXddsUvlO5JNmfXU7La07dvTJLwmVYFxeJprosw8SnCfygw--HbDUJZfMw",
      brand: "Fanta",
      des: "Lorem ipsum dolor sit amet.",
      price: "0.5$"
    },
    {
      id: 5,
      img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRxDw9RyaJAcHeiDvgi2SNNLO7pnqa7yfpFpXgxDzQ9_p5OGHmLUlMA8DnW2K-ZcCVopnPim3e1FTkW73I",
      brand: "Mountain Dew",
      des: "Lorem ipsum dolor sit amet.",
      price: "0.6$"
    },
    {
      id: 6,
      img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcS_uQM9ewI-Tl34HpmkeCOBqXBCSxY9z09df7mOa6jwAuMm33n_TAhDV5hyYtIixMrT9EKNnYzP48uzMEY",
      brand: "7UP",
      des: "Lorem ipsum dolor sit amet.",
      price: "0.5$"
    },
    {
      id: 7,
      img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTJmLM3rRiHiAV6lMFyiqZ3VAB0SECTrAnjqpgTOE9ylBLThffd_11y-sy7MkmyvBmFkXhO-44QhWvsFeA",
      brand: "Dr Pepper",
      des: "Lorem ipsum dolor sit amet.",
      price: "0.7$"
    },
    {
      id: 8,
      img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSHQcoWHAhEzAkS_6icJ0w1Kd6-ohmtIziSnZEbtOO2Q23tuUnzaU--VA_lX5VZFjOwPIgqTpIXpNIuAwE",
      brand: "Red Bull",
      des: "Lorem ipsum dolor sit amet.",
      price: "1.5$"
    },
    {
      id: 9,
      img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSBN6695ZTdInviXU74oACGt481aWsQym1McKmS0FpiTPfLm_aAGjfHqn7dy2VRPCTHN0OSzd5BVnadVKQ",
      brand: "Monster Energy",
      des: "Lorem ipsum dolor sit amet.",
      price: "1.8$"
    },
    {
      id: 10,
      img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQ2rnu9jzuqhZYPx5bm1mkMOefrWX0dZEyIAdIo9EOEGDfEADUAd1jMpHcBlI7CdABfOYk3dXE_zCSBH4A",
      brand: "Gatorade",
      des: "Lorem ipsum dolor sit amet.",
      price: "1.2$"
    },
    {
      id: 11,
      img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTVeJ7zjYbDAwII-lEhWzaxe3ksF12TXuVsJhe1VdqWP9VOmvaXhookfJbN3AScUqbj3ZVM2nIuiA_mwVQ",
      brand: "Powerade",
      des: "Lorem ipsum dolor sit amet.",
      price: "1.2$"
    },
    {
      id: 12,
      img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQxpoUEdTEVFy2IQF0K4Z5ltKBW-bY1FDCaHZZ_9Yjz2f5y2GYpz9TGSlSST_ME5lUsovJRx_lawOtBYOQ",
      brand: "Lipton Ice Tea",
      des: "Lorem ipsum dolor sit amet.",
      price: "0.8$"
    },
    {
      id: 13,
      img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQIbmq-BfeNnKLswoqHr9LGc_kzW0InrZWo6pIV4tQ67-8J0RlGsIst24_DLDpOlE7ggWElvNqxX-VTkM0",
      brand: "Fuze Tea",
      des: "Lorem ipsum dolor sit amet.",
      price: "0.8$"
    },
    {
      id: 14,
      img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcT0-7Df39zxWL0bvt0av5mpx-6SVmQgeoJe5Lc7SP0eTGoouvJvwqJE-8i6L_7l4me9xFcPuGSTVHhCmaw",
      brand: "Minute Maid",
      des: "Lorem ipsum dolor sit amet.",
      price: "1.0$"
    },
    {
      id: 15,
      img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQc5a-TB7r8kenUYps0gFPwPo98c4iRLpoN4gKjlVVTBrIpXQje47MTHfwJ73JdEDZMdZrZnMb-lOVJYxM",
      brand: "Tropicana",
      des: "Lorem ipsum dolor sit amet.",
      price: "1.3$"
    },
    {
      id: 16,
      img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQWbt3mKH0WZp6LGN3OaoI74KOnGKl73dv7QUwhcxS0bR80aQbD-DFlBUoSwDUqItkaKIbKa-Az6WUXKOs",
      brand: "Schweppes",
      des: "Lorem ipsum dolor sit amet.",
      price: "0.7$"
    },
    {
      id: 17,
      img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTjeb3JGw4j3w9dtgyvbaFgtnjuTtAfUid-NAVGcGLfKrq5C5R-pXGVJe2fiwtAUXGBVZnGBv8QUr8bkTE",
      brand: "Canada Dry",
      des: "Lorem ipsum dolor sit amet.",
      price: "0.7$"
    },
    {
      id: 18,
      img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcS6gRKXTK2ICUpfVsvi_89_wY7lFgDCpfeNkoUWYRsCtf6XIWVstjPjgxnk_aCX0SeJp2UoMIrhRKNHiWA",
      brand: "Pocari Sweat",
      des: "Lorem ipsum dolor sit amet.",
      price: "0.9$"
    },
    {
      id: 19,
      img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRTo2clvwCos7ZP1KFX0VLMnzoUu1cBB1QAGZUcwe1aClC0mOH6JMjfdU3ENwZXz9sDthI0ABUrUGCjGdk",
      brand: "Evian",
      des: "Lorem ipsum dolor sit amet.",
      price: "1.0$"
    },
    {
      id: 20,
      img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTBy4dLYqvLrnGel9Wo1jur424OLSnOrTK_XzNvMs68PIXAZM8Ba9DdabWxrm__jM_XBu0KFZvd6vONmq4",
      brand: "Dasani",
      des: "Lorem ipsum dolor sit amet.",
      price: "0.4$"
    }
  ];

  // const filterProducts = products.filter(function (product) {
  //   // return product.price == "0.5$";
  //   return true;
  // })

  return <div className="products">
    {/* <Card /> */}
    {/* Reactjs not recommand to use index as unique key! */}
    {
      // products.map(function ({ id, img, brand, des, price }) {
      //   return <Card key={id} img={img} brand={brand} des={des} price={price} />
      // })
      products.map(function (product) {
        return <Card key={product.id} {...product} />
      })
    }
  </div>
}

export default Products