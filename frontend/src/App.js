import React, {useEffect, useState, useRef} from 'react';
import VolunteerForm from './components/VolunteerForm';
import VolunteerList from './components/VolunteerList';
import MapView from './components/MapView';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

export default function App(){
  const [volunteers,setVolunteers] = useState([]);
  const clientRef = useRef(null);

  const fetchList = async ()=>{
    try{
      const res = await fetch('http://localhost:8080/api/volunteers/list');
      const data = await res.json();
      setVolunteers(data);
    }catch(e){ console.error(e); }
  };

  useEffect(()=>{ fetchList(); }, []);

  useEffect(()=>{
    // connect STOMP client
    const socketUrl = 'http://localhost:8080/ws-volunteers'; // SockJS endpoint
    const client = new Client({ brokerURL: undefined, webSocketFactory: ()=> new SockJS(socketUrl) });
    client.onConnect = () => {
      client.subscribe('/topic/volunteers', message => {
        try{
          const payload = JSON.parse(message.body);
          setVolunteers(prev => {
            // replace or add
            const exists = prev.find(p=>p.id===payload.id);
            if(exists) return prev.map(p=> p.id===payload.id ? payload : p);
            return [payload, ...prev];
          });
        }catch(e){ console.error(e); }
      });
    };
    client.activate();
    clientRef.current = client;
    return ()=> client.deactivate();
  }, []);

  const addVolunteer = (v)=> setVolunteers(prev=> [v, ...prev]);

  return (
    <div className="app">
      <div className="header">
        <div className="logo">DV</div>
        <div>
          <div style={{fontSize:20,fontWeight:800}}>Disaster Volunteer Network</div>
          <div style={{color:'#6b7280'}}>Real-time volunteer location & availability dashboard</div>
        </div>
      </div>
      <div className="grid">
        <div className="card">
          <VolunteerForm onSaved={addVolunteer}/>
          <div style={{marginTop:12}}><MapView volunteers={volunteers}/></div>
        </div>
        <div className="card">
          <h3 style={{margin:0}}>Volunteers</h3>
          <div className="list"><VolunteerList items={volunteers}/></div>
        </div>
      </div>
    </div>
  );
}
