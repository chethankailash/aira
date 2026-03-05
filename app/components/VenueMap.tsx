export default function VenueMap() {
  return (
    <div className="map-wrapper">
      <iframe
        src="https://maps.google.com/maps?q=1B+Dittmer+Ln,+Lindenhurst,+IL+60046&t=&z=15&ie=UTF8&iwloc=&output=embed"
        width="100%"
        height="450"
        style={{ border: 0, display: "block" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Aira Birthday Party Venue"
      />
    </div>
  );
}
