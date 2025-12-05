export const stylesTablet = {
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 60,
    paddingTop: 20,
  },

  // Simple centered card, no shadows
  card: {
    width: '80%',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignSelf: 'center',
    marginTop: 30,
  },

  cardTitle: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 16,
    fontWeight: '500',
  },

  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
    paddingHorizontal: 16,
    marginTop: 16,
    fontSize: 18,
    alignSelf: 'center',
  },

  primaryBtn: {
    width: '100%',
    height: 54,
    backgroundColor: 'gold',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    alignSelf: 'center',
  },
  primaryBtnText: {
    color: '#ffffff',
    fontSize: 18,
  },

  secondaryBtn: {
    width: '100%',
    height: 54,
    borderWidth: 1,
    borderColor: 'gold',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    alignSelf: 'center',
  },
  secondaryBtnText: {
    color: 'gold',
    fontSize: 18,
  },

  listContainer: {
    paddingBottom: 150,
    paddingTop: 10,
  },

  // Simple flat list item, no elevation
  noteCard: {
    width: '100%',
    minHeight: 80,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignSelf: 'center',
  },

  noteTitle: {
    fontSize: 22,
    fontWeight: '500',
    marginBottom: 4,
  },

  noteDesc: {
    fontSize: 16,
    color: '#555555',
  },

  deleteText: {
    color: 'red',
    fontSize: 16,
    textAlign: 'right',
  },

  editText: {
    color: 'blue',
    fontSize: 16,
    marginTop: 8,
    textAlign: 'right',
  },

  // Bottom bar still, just taller for tablet
  fab: {
    width: '100%',
    height: 64,
    backgroundColor: 'gold',
    position: 'absolute',
    bottom: 24,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  fabText: {
    color: '#ffffff',
    fontSize: 20,
  },
};
