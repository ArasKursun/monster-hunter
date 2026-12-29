import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

// The database uses snake_case columns, the components use camelCase.
function fromRow(row) {
  return {
    id: row.id,
    name: row.name,
    image: row.image_url,
    imageCredit: row.image_credit ?? "",
  };
}

function toRow(monster) {
  return {
    name: monster.name,
    image_url: monster.image,
    image_credit: monster.imageCredit || null,
  };
}

// Loads the monsters of one place and offers actions to change them.
// All Supabase calls for monsters live here, so components never touch the database.
export function useMonsters(place) {
  const placeId = place?.id;

  // Remembering which place the list belongs to lets us tell when it's still loading.
  const [loaded, setLoaded] = useState({
    placeId: null,
    monsters: [],
    error: null,
  });
  // Stored with its place, so an error from one shop isn't shown at the next.
  const [failedAction, setFailedAction] = useState({ placeId: null, message: null });
  const actionError = failedAction.placeId === placeId ? failedAction.message : null;

  function setActionError(message) {
    setFailedAction({ placeId, message });
  }

  useEffect(() => {
    if (!placeId) return;

    // If the user picks another place before this request finishes, ignore its answer.
    let ignore = false;

    supabase
      .from("monsters")
      .select("*")
      .eq("place_id", placeId)
      .order("created_at")
      .then(({ data, error }) => {
        if (ignore) return;
        setLoaded({
          placeId,
          monsters: error ? [] : data.map(fromRow),
          error: error ? "Couldn't load the monsters here." : null,
        });
      });

    return () => {
      ignore = true;
    };
  }, [placeId]);

  const isLoading = Boolean(placeId) && loaded.placeId !== placeId;

  function updateList(change) {
    setLoaded((current) => ({ ...current, monsters: change(current.monsters) }));
  }

  // Each action returns true if it worked, so forms know whether to reset.
  async function addMonster(monster) {
    // The place may not be in the database yet. ignoreDuplicates skips it if it is.
    const { error: placeError } = await supabase
      .from("places")
      .upsert(
        { id: place.id, name: place.name, lat: place.lat, lng: place.lng },
        { onConflict: "id", ignoreDuplicates: true },
      );
    if (placeError) {
      setActionError("Couldn't save this place.");
      return false;
    }

    const { data, error } = await supabase
      .from("monsters")
      .insert({ ...toRow(monster), place_id: place.id })
      .select()
      .single();
    if (error) {
      setActionError("Couldn't add the monster.");
      return false;
    }

    updateList((monsters) => [...monsters, fromRow(data)]);
    setActionError(null);
    return true;
  }

  async function updateMonster(id, changes) {
    const { data, error } = await supabase
      .from("monsters")
      .update(toRow(changes))
      .eq("id", id)
      .select()
      .single();
    if (error) {
      setActionError("Couldn't save your changes.");
      return false;
    }

    updateList((monsters) =>
      monsters.map((m) => (m.id === id ? fromRow(data) : m)),
    );
    setActionError(null);
    return true;
  }

  async function deleteMonster(id) {
    const { error } = await supabase.from("monsters").delete().eq("id", id);
    if (error) {
      setActionError("Couldn't delete the monster.");
      return false;
    }

    updateList((monsters) => monsters.filter((m) => m.id !== id));
    setActionError(null);
    return true;
  }

  return {
    monsters: isLoading ? [] : loaded.monsters,
    isLoading,
    error: isLoading ? null : (loaded.error ?? actionError),
    addMonster,
    updateMonster,
    deleteMonster,
  };
}
