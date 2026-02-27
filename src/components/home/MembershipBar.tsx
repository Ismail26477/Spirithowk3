const MembershipBar = () => {
  return (
    <section className="mx-4 my-5 p-5 rounded-lg bg-primary text-primary-foreground text-center">
      <h2 className="font-street text-lg mb-1">Join the Spirithowk Tribe</h2>
      <p className="text-xs opacity-80 mb-3">Get exclusive drops, early access & member-only deals</p>
      <div className="flex gap-2">
        <input
          type="email"
          placeholder="Your email"
          className="flex-1 px-3 py-2 rounded text-xs bg-primary-foreground text-foreground placeholder:text-muted-foreground"
        />
        <button className="bg-foreground text-background px-4 py-2 rounded text-xs font-medium">
          Join
        </button>
      </div>
    </section>
  );
};

export default MembershipBar;
