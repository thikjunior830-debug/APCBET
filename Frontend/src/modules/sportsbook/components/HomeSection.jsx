import PsdPage from "../../../shared/components/PsdPage.jsx";

export default function HomeSection({ title = "EXCLUSIVE" }) {
  return <PsdPage title={title.toUpperCase()} type="list" />;
}
