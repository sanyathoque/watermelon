import { database } from '@/db/database';
import { useEffect, useState } from 'react';
import { FlatList, Text, TextInput, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { stylesMobile } from './stylesMobile';
import { stylesTablet } from './stylesTablet';

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();

  const isTablet = width >= 768 && height >= 450;
  console.log('isTablet:', width, height, isTablet);
  const styles = isTablet ? stylesTablet : stylesMobile;

  const [showCard, setShowCard] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [notes, setNotes] = useState([]);
  const [type, setType] = useState('new');
  const [selectedId, setSelectedId] = useState('');

  useEffect(() => {
    getNotes();
    console.log('rendered');
  }, []);

  const getNotes = () => {
    const notesData = database.collections.get('notes');
    notesData.query().observe().forEach((items) => {
      const temp = items.map((data) => data._raw);
      setNotes(temp);
    });
  };

  const addNote = async () => {
    await database.write(async () => {
      await database.get('notes').create((note) => {
        note.note = title;
        note.desc = desc;
      });
    });

    setTitle('');
    setDesc('');
    setShowCard(false);
  };

  const updateNote = async () => {
    if (!selectedId) return;

    await database.write(async () => {
      const note = await database.get('notes').find(selectedId);
      await note.update((item) => {
        item.note = title;
        item.desc = desc;
      });
    });

    setType('new');
    setTitle('');
    setDesc('');
    setShowCard(false);
    getNotes();
  };

  const deleteNote = async (id) => {
    await database.write(async () => {
      const note = await database.get('notes').find(id);
      await note.destroyPermanently();
    });
    getNotes();
  };

  return (
    <SafeAreaView style={styles.container}>
      {showCard && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            {type === 'new' ? 'Add Note' : 'Update Note'}
          </Text>

          <TextInput
            placeholder="Enter Note Title"
            style={styles.input}
            value={title}
            onChangeText={setTitle}
          />

          <TextInput
            placeholder="Enter Note Desc"
            style={styles.input}
            value={desc}
            onChangeText={setDesc}
          />

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => (type === 'new' ? addNote() : updateNote())}
          >
            <Text style={styles.primaryBtnText}>
              {type === 'edit' ? 'Save Note' : 'Add New Note'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={() => setShowCard(false)}>
            <Text style={styles.secondaryBtnText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <View style={styles.noteCard}>
            <View>
              <Text style={styles.noteTitle}>{item.note}</Text>
              <Text style={styles.noteDesc}>{item.desc}</Text>
            </View>

            <View>
              <Text style={styles.deleteText} onPress={() => deleteNote(item.id)}>
                DELETE
              </Text>
              <Text
                style={styles.editText}
                onPress={() => {
                  setType('edit');
                  setTitle(item.note);
                  setDesc(item.desc || '');
                  setSelectedId(item.id);
                  setShowCard(true);
                }}
              >
                EDIT
              </Text>
            </View>
          </View>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => setShowCard(true)}>
        <Text style={styles.fabText}>Add New Note</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
