import React from 'react';

export default function VolunteerList({items}){
  if(!items || items.length===0) return <div style={{padding:12,color:'#6b7280'}}>No volunteers yet</div>;
  return items.map(it=> (
    <div key={it.id || Math.random()} className="item">
      <div>
        <div style={{fontWeight:800}}>{it.name}</div>
        <div style={{fontSize:13,color:'#6b7280'}}>{it.phone}</div>
      </div>
      <div style={{textAlign:'right'}}>
        <div style={{fontSize:13}}>{it.available ? 'Available' : 'Busy'}</div>
        <div style={{fontSize:12,color:'#6b7280'}}>{it.latitude.toFixed(4)}, {it.longitude.toFixed(4)}</div>
      </div>
    </div>
  ));
}
