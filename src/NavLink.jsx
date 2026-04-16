import styled from "styled-components";

const Link = styled.a`
  color: black;
  text-decoration: none;

  &:hover {
    color: red;
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

function NavLink() {
  return <Link href="#">Home</Link>;
}

export default NavLink;