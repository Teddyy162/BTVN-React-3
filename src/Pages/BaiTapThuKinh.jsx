import { useState } from "react";

const dataGlasses = () =>
    [
        {
            "id": 1,
            "price": 30,
            "name": "GUCCI G8850U",
            "url": "./glassesImage/v1.png",
            "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
        },
        {
            "id": 2,
            "price": 50,
            "name": "GUCCI G8759H",
            "url": "./glassesImage/v2.png",
            "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
        },
        {
            "id": 3,
            "price": 30,
            "name": "DIOR D6700HQ",
            "url": "./glassesImage/v3.png",
            "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
        },
        {
            "id": 4,
            "price": 70,
            "name": "DIOR D6005U",
            "url": "./glassesImage/v4.png",
            "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
        },
        {
            "id": 5,
            "price": 40,
            "name": "PRADA P8750",
            "url": "./glassesImage/v5.png",
            "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
        },
        {
            "id": 6,
            "price": 60,
            "name": "PRADA P9700",
            "url": "./glassesImage/v6.png",
            "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
        },
        {
            "id": 7,
            "price": 80,
            "name": "FENDI F8750",
            "url": "./glassesImage/v7.png",
            "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
        },
        {
            "id": 8,
            "price": 100,
            "name": "FENDI F8500",
            "url": "./glassesImage/v8.png",
            "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
        },
        {
            "id": 9,
            "price": 60,
            "name": "FENDI F4300",
            "url": "./glassesImage/v9.png",
            "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
        }
    ]

const BaiTapThuKinh = () => {
    const [selectGlasses, setSelectGlasses] = useState(dataGlasses()[0]);


    return (
        <div style={{
            backgroundImage: "url('/glassesImage/background.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            minHeight: '100vh',
            display: 'block'
        }}>
            <div style={{ backgroundColor: 'rgba(0,0,0,.5)', minHeight: '100vh' }}>

                <h3 style={{ backgroundColor: 'rgba(148, 0, 211, 0.8)' }} className='text-center text-light p-5'>
                    Try glasses app online
                </h3>
                <div className="container mt-5">
                    <div className="row justify-content-center">
                        <div className="col-6">
                            <div className="position-relative">
                                <img className='position-absolute' src="/glassesImage/model.jpg" alt="model" style={{ width: '50%' }} />
                                <img className='position-absolute' style={{ width: '150px', top: '100px', left: '80px', opacity: '0.7' }} src={selectGlasses.url} alt={selectGlasses.name} />
                                <div className="position-relative p-2" style={{ width: '50%', height: 'fit-content', top: '300px', backgroundColor: 'orange' }}>
                                    <p className="fw-bold">Tên Kính: <span className="text-success">{selectGlasses.name}</span> </p>
                                    <p className="fw-bold">Giá: <span className="text-success">{selectGlasses.price}</span></p>
                                    <p className="fw-bold">Mô tả: <span className="text-danger">{selectGlasses.desc}</span> </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-6">
                            <img className='img-fluid' src="/glassesImage/model.jpg" alt="model" style={{ width: '50%' }} />
                        </div>
                    </div>
                </div>
                <div className="container text-center" style={{ marginTop: '100px' }}>
                    <div className="row bg-light p-3 justify-content-center">
                        {dataGlasses().map((glasses) => {
                            return (
                                <div className="col-2" key={glasses.id}>
                                    <img
                                        src={glasses.url}
                                        alt={glasses.name}
                                        className="img-fluid"
                                        style={{ cursor: "pointer" }}
                                        onClick={() => setSelectGlasses(glasses)}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BaiTapThuKinh;