import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function Mail() {
  return (
    <>
     <Navbar/>
     <div className="main">
        <Sidebar/> 
        <div className="hhone">
      <h1>TEMPLATES</h1>
      <div>
        
      </div>
      <div className="ma-in">
      <div className="outer-box">
       <div class="inner">
    <h3 class="inner-title">
      <strong>Interview Invitation</strong>
    </h3>
  </div>
  <div class="inner">
    <h3 class="inner-title">
      <strong>Occasion Greetings</strong>
    </h3>
  </div>
  <div class="inner">
    <h3 class="inner-title">
      <strong>Holiday Announcement</strong>
    </h3>
  </div>  
 
</div>
<div className="outer-boxx">
            <div class="inner">
              <h3 class="inner-title">
                <strong>Promotional Offers</strong>
              </h3>
            </div>
            <div class="inner">
              <h3 class="inner-title">
                <strong>Event Invitation</strong>
              </h3>
            </div>
            <div class="inner">
              <h3 class="inner-title">
                <strong>Festival Celebration</strong>
              </h3>
            </div>
          
      </div>
      <div className="outer-boxxx">
           <div class="inner">
              <h3 class="inner-title">
                <strong>Reminder</strong>
              </h3>
            </div>
            <div class="inner">
              <h3 class="inner-title">
                <strong>General Announcement</strong>
              </h3>
            </div>
            <div class="inner">
              <h3 class="inner-title">
                <strong>Feedback Request</strong>
              </h3>
            </div>
          
      </div>

      </div>
      </div>

</div>

    </>
  )
}
