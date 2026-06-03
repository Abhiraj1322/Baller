import React from 'react'

const SlotCard = ({slot,slots,setslots}) => {
const handlejoin=()=>{
if (slot.players>=15)
  return

const updateslot =slots.map((s)=>
s.id ===slot.id ?{...s ,players: s.players+1}
:s
);
setslots(updateslot)
}
  return (
  <div>
 <p>{slot.time}</p>
   <p>players</p> <p>{slot.players}/15 players  </p>
<button disabled={slot.players>=15} onClick={handlejoin}>{slot.players>=15?"full": "Join"}</button>
    </div>
  )
}

export default SlotCard