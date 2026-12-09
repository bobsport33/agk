import type { GetServerSideProps } from "next";

// Resume downloads are configured on the portfolio CTA once the approved file is supplied.
export const getServerSideProps: GetServerSideProps = async () => ({
	redirect: { destination: "/creative-work#resume", permanent: false }
});

export default function Resume() {
	return null;
}
