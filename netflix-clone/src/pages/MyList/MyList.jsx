import React from 'react'
import './MyList.css'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import TitleCards from '../../components/TitleCards/TitleCards'
import {useAuth} from '../../context/authContext'

function MyList(){
    const {myList} = useAuth();

    return(
        <div className="my-list">
            <Navbar/>
            <div className="my-list-content">
                {myList.length > 0 ? (
                    <TitleCards title="My List" category="custom" data={myList}/>
                ) : (
                    <div className="empty-list">
                        <h1>You haven't added anything to your list yet.</h1>
                        <p>Explore movies and click the '+' icon to save them here.</p>
                    </div>
                )}
            </div>
            <Footer/>
        </div>
    );
}

export default MyList;