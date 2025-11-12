import React, {useState} from 'react';

export default function VolunteerForm({onSaved}){
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [lat,setLat]=useState('');
  const [lng,setLng]=useState('');
  const [available,setAvailable]=useState(true);
  const [msg,setMsg]=useState('');

  const fillLocation = ()=>{
    if(!navigator.geolocation){ setMsg('Geolocation not supported'); return; }
    navigator.geolocation.getCurrentPosition(p=>{
      setLat(p.coords.latitude.toFixed(6)); setLng(p.coords.longitude.toFixed(6)); setMsg('Location filled');
    }, ()=> setMsg('Permission denied'));
  };

  const save = async ()=>{
    if(!name||!phone||!lat||!lng){ setMsg('Please fill required fields'); return; }
    const payload = { name, phone, latitude:parseFloat(lat), longitude:parseFloat(lng), available };
    try{
      const res = await fetch('http://localhost:8080/api/volunteers/upsert', {
        method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)
      });
      if(res.ok){ const data = await res.json(); setName(''); setPhone(''); setLat(''); setLng(''); setMsg('Saved'); if(onSaved) onSaved(data); }
      else setMsg('Save failed');
    }catch(e){ setMsg('Server unreachable'); }
  };

  return (
    <div>
      <h3>Register / Update Volunteer</h3>
      <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input className="input" placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} style={{marginTop:8}}/>
      <div style={{display:'flex',gap:8, marginTop:8}}>
        <input className="input" placeholder="Latitude" value={lat} onChange={e=>setLat(e.target.value)} />
        <input className="input" placeholder="Longitude" value={lng} onChange={e=>setLng(e.target.value)} />
      </div>
      <div style={{marginTop:8}}><label><input type="checkbox" checked={available} onChange={e=>setAvailable(e.target.checked)} /> Available</label></div>
      <div style={{display:'flex',gap:8, marginTop:8}}>
        <button className="btn" onClick={fillLocation} type="button">Use my location</button>
        <button className="btn" onClick={save} type="button">Save Volunteer</button>
      </div>
      {msg && <div style={{marginTop:8,color:'#06b6d4'}}>{msg}</div>}
    </div>
  );
}
