import styled from "styled-components";

const Card = styled.div`
  padding: 10px;
  color: white;
  background-color: ${(props) =>
    props.type === "success" ? "green" : "red"};
`;

function StatusCard({ type }) {
  return <Card type={type}>{type}</Card>;
}

export default StatusCard;