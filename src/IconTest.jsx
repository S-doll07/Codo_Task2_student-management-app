import { Users, Building2 } from "lucide-react";

function IconTest() {
  return (
    <div style={{ padding: "30px", color: "black" }}>
      <h2>Lucide Icon Test</h2>

      <Users size={40} />
      <Building2 size={40} />

      <p>If these icons appear, basic icon rendering works.</p>
    </div>
  );
}

export default IconTest;