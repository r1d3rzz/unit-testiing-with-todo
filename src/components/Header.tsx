const Header = ({ title = "Simple Todo" }: { title?: string }) => {
  return (
    <div
      className="bg-blue-500 text-white py-2 text-center"
      data-testid="title"
    >
      {title}
    </div>
  );
};

export default Header;
