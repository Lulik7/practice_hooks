// import {useEffect, useState} from 'react';

// ---------1------useEffect---------------//
//
// interface Data {
//     message: string;
// }
//
// const DataFetcher = () => {
//     const [data, setData] = useState<Data | null>(null);
//     const [isLoading, setIsLoading] = useState<boolean>(true);
//
//     useEffect(() => {
//
//         setTimeout(() => {
//             const fetchedData: Data = {
//                 message: 'Данные успешно загружены!'};
//             setData(fetchedData);
//             setIsLoading(false);
//         }, 2000);
//     }, []);
//
//     if (isLoading) {
//         return <h2>Загрузка...</h2>;
//     }
//
//
//     return (
//         <div>
//             <h2>Данные:</h2>
//             <p>{data?.message}</p>
//         </div>
//     );
// }
//
// export default DataFetcher;


// --------------2----useEffect-------------//
//
// function TitleUpdater(){
//     const [count, setCount] = useState<number>(0);
//
//     useEffect(() => {
//         document.title =`Counter: ${count}`;
//     },[]);
//
//     return (
//         <div>
//             <h2>Counter: {count}</h2>
//             <button onClick={()=>setCount(count+1)}>Увеличить счетчик
//             </button>
//         </div>
//     )
//
// }
// export default TitleUpdater;

// --------------3----useEffect---Timer c функцией очистки----------//
//
// function Timer(){
//     const [seconds, setSeconds] = useState<number>(0);
//
//     useEffect(() => {
//         const intervalId = setInterval(() => {
//             setSeconds(prevSeconds => prevSeconds + 1);
//         }, 2000);
//
//         return () => {
//             clearInterval(intervalId);
//         };
//
//
//         },[])
//
//     return(
//         <div>
//             <h2>Timer: {seconds} seconds</h2>
//         </div>
//     )
//
//
// }
// export default Timer;
//
//

// --------------4---useEffect------Fetching данных с зависимостью---------------//


//
// interface User {
//     id: number;
//     name: string;
//     email: string;
// }
//
// function UserProfile() {
//     const [userId, setUserId] = useState<number>(1);
//     const [userData, setUserData] = useState<User | null>(null);
//     const [isLoading, setIsLoading] = useState<boolean>(false);
//
//     useEffect(() => {
//         async function fetchUserData() {
//             setIsLoading(true);
//             setUserData(null);
//
//             try {
//                 const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
//
//                 if (!response.ok) {
//                     throw new Error('Данные не найдены');
//                 }
//
//                 const data: User = await response.json();
//                 setUserData(data);
//             } catch (error) {
//                 console.error("Ошибка при получении данных:", error);
//             } finally {
//                 setIsLoading(false);
//             }
//         }
//
//         fetchUserData();
//     }, [userId]);
//
//     return (
//         <div>
//             <h2>Profile of user {userId}</h2>
//             <br/>
//             <div>
//                 <button onClick={() => setUserId(1)}>User 1</button><br/> <br/>
//                 <button onClick={() => setUserId(2)}>User 2</button><br/> <br/>
//                 <button onClick={() => setUserId(3)}>User 3</button>
//             </div>
//
//             {isLoading ? (
//                 <p>Loading...</p>
//             ) : userData ? (
//                 <div>
//                     <h3>{userData.name}</h3>
//                     <p>Email: {userData.email}</p>
//                 </div>
//             ) : (
//                 <p>No data.</p>
//             )}
//         </div>
//     );
// }
//
// export default UserProfile;
//


// --------------5----useRef------Video Player-------//

//
// import { useRef } from 'react';
//
// function VideoPlayer() {
//     const videoRef = useRef<HTMLVideoElement>(null);
//
//     const handlePlay = () => {
//         videoRef.current?.play();
//     };
//
//     const handlePause = () => {
//         videoRef.current?.pause();
//     };
//
//     return (
//         <div>
//             <h3>Video Player</h3>
//             <video ref={videoRef} width="300" controls>
//                 <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
//                 Your browser does not support video.
//             </video>
//             <div>
//                 <button onClick={handlePlay}>Play</button> <br/> <br/>
//                 <button onClick={handlePause}>Pause</button>
//             </div>
//         </div>
//     );
// }
//
// export default VideoPlayer;