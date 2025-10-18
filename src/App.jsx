import { useEffect, useState, useTransition } from "react";
import "./App.css";
import { getCountryIndData } from "./API/postApi";

function App() {
  const [isPending, startTransition] = useTransition();
  const [country, setCountry] = useState(null);

  const searchParams = new URLSearchParams(window.location.search);
  const name = searchParams.get("country");

  useEffect(() => {
    startTransition(async () => {
      try {
        const res = await getCountryIndData(name);
        console.log(res.data[0]);
        setCountry(res.data[0]);
      } catch (error) {
        console.error("Error fetching country:", error);
      }
    });
  }, [name]);

  if (!country) {
    return <h1>Loading...</h1>;
  }
  let india = [{ url: "https://static.vecteezy.com/system/resources/previews/032/475/205/large_2x/hawa-mahal-the-temple-of-the-winds-jaipur-rajasthan-india-hawa-mahal-palace-palace-of-the-winds-in-jaipur-rajasthan-ai-generated-free-photo.jpg" },
  {
    url: "https://res.cloudinary.com/sagacity/image/upload/c_crop,h_2814,w_4241,x_0,y_0/c_limit,dpr_auto,f_auto,fl_lossy,q_80,w_1080/shutterstock_400068991_qpukq2.jpg"
  },
  {
    url: "https://cdn.getyourguide.com/image/format=auto,fit=crop,gravity=auto,quality=60,width=620,height=400,dpr=2/tour_img/4fb373d38afedca7.jpeg"
  },
  {
    url: "https://cdn.getyourguide.com/image/format=auto,fit=contain,gravity=auto,quality=60,width=1440,height=650,dpr=2/tour_img/9a12aa07e428d4e6.jpeg"
  }
  ]
  let pakistan = [{ url: "https://assets.traveltriangle.com/blog/wp-content/uploads/2021/09/Neelum-Valley.jpg" },
  {
    url: "https://tse4.mm.bing.net/th/id/OIP.IgeV2oNlrRalbO-7Qdxq9gHaES?cb=12&pid=ImgDet&w=474&h=274&rs=1&o=7&rm=3"
  },
  {
    url: "https://tse3.mm.bing.net/th/id/OIP.EZgPsNF_lQWEVYANVzkkZwHaER?cb=12&pid=ImgDet&w=474&h=273&rs=1&o=7&rm=3"
  },
  {
    url: "https://tse1.mm.bing.net/th/id/OIP.DzuBvSmULrs6Ci2MHBmleAHaD4?cb=12&pid=ImgDet&w=474&h=248&rs=1&o=7&rm=3"
  }
  ]
  return (
    <section className="w-full flex flex-col lg:flex-row justify-between ">

      <section className="flex flex-col items-center justify-center">
        <h1>{country.name.common}</h1>
        <img src={country.flags.png} alt={country.name.common} 
        className=""
        />
        <p>Population: {country.population}</p>
        <p>Region: {country.region}</p>
        <p>Subregion: {country.subregion}</p>
        <p>Top Level Domain: {country.tld.join(", ")}</p>
        <p>
          Currencies:{" "}
          {Object.values(country.currencies)
            .map((currency) => currency.name)
            .join(", ")}
        </p>
      </section>
      <section className="p-10">
        {country.name.common.toLowerCase() === "india" ? (
          <div className="carousel carousel-center bg-neutral rounded-box max-w-md space-x-4 p-4">
            {india.map((image, index) => (
              <div className="carousel-item" key={index}>
                <img
                  src={image.url}
                  alt={`Image ${index + 1}`}
                  className="rounded-box w-[400px] h-[200px]"
                />
              </div>
            ))}
          </div>
        ) : country.name.common.toLowerCase() === "pakistan" ? (
          <div className="carousel carousel-center bg-neutral rounded-box max-w-md space-x-4 p-4">
            {pakistan.map((image, index) => (
              <div className="carousel-item" key={index}>
                <img
                  src={image.url}
                  alt={`Image ${index + 1}`}
                  className="rounded-box w-[400px] h-[200px]"
                />
              </div>
            ))}
          </div>
        ) : (
          <h1>No Images Available</h1>
        )}
      </section>
    </section>

  );
}
export default App;

// import "./App.css";
// import { getCountryIndData } from "./API/postApi";

// function App() {
//   const [isPending, startTransition] = useTransition();
//   const [country, setCountry] = useState(null);

//   const searchParams = new URLSearchParams(window.location.search);
//   const countryName = searchParams.get("country");

//   useEffect(() => {
//     if (!countryName) return;
//     startTransition(async () => {
//       try {
//         const res = await getCountryIndData(countryName);
//         if (res?.data?.[0]) setCountry(res.data[0]);
//       } catch (error) {
//         console.error("Error fetching country:", error);
//       }
//     });
//   }, [countryName]);

//   if (!country) return <h1 className="text-center mt-10">Loading...</h1>;

//   const imageCollections = {
//     india: [
//       {
//         url: "https://static.vecteezy.com/system/resources/previews/032/475/205/large_2x/hawa-mahal-the-temple-of-the-winds-jaipur-rajasthan-india-hawa-mahal-palace-palace-of-the-winds-in-jaipur-rajasthan-ai-generated-free-photo.jpg",
//       },
//       {
//         url: "https://res.cloudinary.com/sagacity/image/upload/c_crop,h_2814,w_4241,x_0,y_0/c_limit,dpr_auto,f_auto,fl_lossy,q_80,w_1080/shutterstock_400068991_qpukq2.jpg",
//       },
//       {
//         url: "https://cdn.getyourguide.com/image/format=auto,fit=crop,gravity=auto,quality=60,width=620,height=400,dpr=2/tour_img/4fb373d38afedca7.jpeg",
//       },
//       {
//         url: "https://cdn.getyourguide.com/image/format=auto,fit=contain,gravity=auto,quality=60,width=1440,height=650,dpr=2/tour_img/9a12aa07e428d4e6.jpeg",
//       },
//     ],
//     pakistan: [
//       {
//         url: "https://assets.traveltriangle.com/blog/wp-content/uploads/2021/09/Neelum-Valley.jpg",
//       },
//       {
//         url: "https://tse4.mm.bing.net/th/id/OIP.IgeV2oNlrRalbO-7Qdxq9gHaES?cb=12&pid=ImgDet&w=474&h=274&rs=1&o=7&rm=3",
//       },
//       {
//         url: "https://tse3.mm.bing.net/th/id/OIP.EZgPsNF_lQWEVYANVzkkZwHaER?cb=12&pid=ImgDet&w=474&h=273&rs=1&o=7&rm=3",
//       },
//       {
//         url: "https://tse1.mm.bing.net/th/id/OIP.DzuBvSmULrs6Ci2MHBmleAHaD4?cb=12&pid=ImgDet&w=474&h=248&rs=1&o=7&rm=3",
//       },
//     ],
//   };

//   const lowerName = country.name.common.toLowerCase();
//   const selectedImages = imageCollections[lowerName] || [];

//   return (
//     <section className="w-full flex flex-col lg:flex-row justify-between items-start gap-10 p-10">
//       {/* Country Details */}
//       <section className="flex flex-col items-center justify-center text-center gap-2">
//         <h1 className="text-3xl font-bold">{country.name.common}</h1>
//         <img
//           src={country.flags.png}
//           alt={`${country.name.common} flag`}
//           className="w-32 h-20 object-cover rounded-md shadow-md"
//         />
//         <p>Population: {country.population.toLocaleString()}</p>
//         <p>Region: {country.region}</p>
//         <p>Subregion: {country.subregion}</p>
//         <p>Top Level Domain: {country.tld.join(", ")}</p>
//         <p>
//           Currencies:{" "}
//           {Object.values(country.currencies || {})
//             .map((c) => c.name)
//             .join(", ")}
//         </p>
//       </section>

//       {/* Image Carousel */}
//       <section className="flex justify-center items-center">
//         {selectedImages.length > 0 ? (
//           <div className="carousel carousel-center bg-neutral rounded-box max-w-md space-x-4 p-4">
//             {selectedImages.map((image, index) => (
//               <div className="carousel-item" key={index}>
//                 <img
//                   src={image.url}
//                   alt={`Image ${index + 1}`}
//                   className="rounded-box w-[400px] h-[200px] object-cover"
//                   loading="lazy"
//                 />
//               </div>
//             ))}
//           </div>
//         ) : (
//           <h1>No Images Available</h1>
//         )}
//       </section>
//     </section>
//   );
// }

// export default App;
